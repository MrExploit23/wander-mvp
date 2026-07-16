# 03 — Modelo de dados e autorização

PostgreSQL (Supabase). Convenções: `snake_case`; PKs `uuid default gen_random_uuid()`; `created_at/updated_at timestamptz`; dinheiro em **unidades mínimas** (`*_minor bigint`) + `currency char(3)`; RLS ativo em **todas** as tabelas.

## Enums

```sql
create type trip_visibility as enum ('public', 'followers', 'private');
create type trip_status     as enum ('draft', 'planned', 'ongoing', 'completed');
create type trip_type       as enum ('leisure','adventure','beach','culture','work',
                                     'family','romantic','budget','luxury','other');
create type item_kind       as enum ('activity','food','transport','accommodation','note');
create type transport_mode  as enum ('walk','car','taxi','bus','train','metro','plane','boat','bike','other');
create type media_kind      as enum ('photo');           -- 'video' pós-MVP
create type follow_status   as enum ('accepted','pending');
create type notif_type      as enum ('follow','follow_request','like','comment','rating','trip_copied');
create type report_target   as enum ('trip','comment','profile','media');
create type report_status   as enum ('open','reviewing','resolved','dismissed');
create type travel_style    as enum ('budget','mid','luxury');
```

## Tabelas principais

### profiles (1:1 com `auth.users`)
```sql
create table profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  username      citext unique not null check (username ~ '^[a-z0-9_]{3,30}$'),
  display_name  text check (char_length(display_name) <= 60),
  avatar_path   text,
  bio           text check (char_length(bio) <= 500),
  country       char(2),                    -- ISO 3166-1
  languages     text[] not null default '{}',
  interests     text[] not null default '{}',
  is_private    boolean not null default false,
  home_currency char(3) not null default 'EUR',
  -- contadores desnormalizados (mantidos por triggers)
  followers_count int not null default 0,
  following_count int not null default 0,
  trips_count     int not null default 0,   -- viagens publicadas
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
```
Criado por trigger em `auth.users` (insert). "Países visitados" é derivado das viagens concluídas (view), não armazenado.

### follows
```sql
create table follows (
  follower_id uuid not null references profiles(id) on delete cascade,
  followee_id uuid not null references profiles(id) on delete cascade,
  status      follow_status not null default 'accepted',  -- 'pending' se perfil privado
  created_at  timestamptz not null default now(),
  primary key (follower_id, followee_id),
  check (follower_id <> followee_id)
);
create index on follows (followee_id) where status = 'accepted';
```

### blocked_users
```sql
create table blocked_users (
  blocker_id uuid not null references profiles(id) on delete cascade,
  blocked_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
```
Bloquear remove follows em ambos os sentidos (trigger) e é filtrado nas políticas de leitura.

### trips
```sql
create table trips (
  id                   uuid primary key default gen_random_uuid(),
  owner_id             uuid not null references profiles(id) on delete cascade,
  title                text not null check (char_length(title) between 1 and 120),
  description          text check (char_length(description) <= 4000),
  cover_media_id       uuid,                        -- FK adicionada após criar media
  start_date           date,
  end_date             date check (end_date >= start_date),
  travelers_count      smallint not null default 1 check (travelers_count between 1 and 50),
  trip_types           trip_type[] not null default '{}',
  style                travel_style,
  currency             char(3) not null default 'EUR',
  budget_planned_minor bigint check (budget_planned_minor >= 0),
  visibility           trip_visibility not null default 'private',
  status               trip_status not null default 'draft',
  allow_copy           boolean not null default true,
  source_trip_id       uuid references trips(id) on delete set null,  -- atribuição de cópia
  published_at         timestamptz,
  -- contadores desnormalizados (triggers)
  likes_count int not null default 0, comments_count int not null default 0,
  favorites_count int not null default 0, copies_count int not null default 0,
  views_count int not null default 0,
  rating_sum int not null default 0, rating_count int not null default 0,
  total_spent_minor bigint not null default 0,      -- soma de expenses convertidas p/ currency
  search_text tsvector generated always as (
    to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(description,''))) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on trips (owner_id, updated_at desc);
create index on trips (visibility, published_at desc) where visibility = 'public' and status <> 'draft';
create index on trips using gin (search_text);
create index on trips using gin (trip_types);
```
Classificação ponderada (para ordenação/descoberta), calculada na query, não armazenada:
`score = (rating_count / (rating_count + m)) * (rating_sum::float / nullif(rating_count,0)) + (m / (rating_count + m)) * C`, com `m = 5` e `C` = média global.

### trip_destinations
```sql
create table trip_destinations (
  id         uuid primary key default gen_random_uuid(),
  trip_id    uuid not null references trips(id) on delete cascade,
  name       text not null,          -- "Lisboa", "Tailândia"
  country    char(2),
  lat        double precision,
  lng        double precision,
  position   int not null default 0
);
create index on trip_destinations (trip_id);
create index on trip_destinations (country);
create index on trip_destinations using gin (to_tsvector('simple', name));
```

### trip_participants (preparação para colaboração)
```sql
create type participant_role as enum ('owner','editor','viewer');
create table trip_participants (
  trip_id    uuid not null references trips(id) on delete cascade,
  user_id    uuid not null references profiles(id) on delete cascade,
  role       participant_role not null default 'viewer',
  created_at timestamptz not null default now(),
  primary key (trip_id, user_id)
);
```
No MVP só existe a linha `owner` (criada por trigger). Todas as políticas de escrita usam esta tabela desde já — ativar colaboração depois será inserir linhas, não reescrever segurança.

### itinerary_days / itinerary_items
```sql
create table itinerary_days (
  id        uuid primary key default gen_random_uuid(),
  trip_id   uuid not null references trips(id) on delete cascade,
  day_index int not null check (day_index >= 1),
  date      date,
  title     text,
  notes     text,
  unique (trip_id, day_index) deferrable initially deferred
);

create table itinerary_items (
  id             uuid primary key default gen_random_uuid(),
  day_id         uuid not null references itinerary_days(id) on delete cascade,
  trip_id        uuid not null references trips(id) on delete cascade,  -- desnormalizado p/ RLS barata
  position       numeric not null,             -- indexação fracionária p/ drag-and-drop
  kind           item_kind not null default 'activity',
  title          text not null,
  description    text,
  start_time     time, end_time time,
  place_id       uuid references places(id) on delete set null,
  cost_minor     bigint check (cost_minor >= 0),
  currency       char(3),
  transport_mode transport_mode,               -- quando kind = 'transport'
  booking_url    text,                          -- link de reserva, identificado na UI
  created_at     timestamptz not null default now()
);
create index on itinerary_items (day_id, position);
create index on itinerary_items (trip_id);
```
`position numeric` com espaçamento (1024, 2048, …): mover um item = atualizar 1 linha (média dos vizinhos); rebalanceamento raro quando o intervalo esgota.

### places
```sql
create table places (
  id                uuid primary key default gen_random_uuid(),
  provider          text not null default 'custom',   -- 'google' | 'custom'
  provider_place_id text,
  name              text not null,
  category          text,
  address           text,
  city              text,
  country           char(2),
  lat               double precision not null,
  lng               double precision not null,
  created_by        uuid references profiles(id) on delete set null,
  created_at        timestamptz not null default now(),
  unique nulls not distinct (provider, provider_place_id)
);
create index on places (country, city);
```
Sem PostGIS no MVP (consultas por bounding box em lat/lng chegam); ativar `earthdistance`/PostGIS se surgir pesquisa por raio.

### media
```sql
create table media (
  id           uuid primary key default gen_random_uuid(),
  owner_id     uuid not null references profiles(id) on delete cascade,
  trip_id      uuid not null references trips(id) on delete cascade,
  day_id       uuid references itinerary_days(id) on delete set null,
  item_id      uuid references itinerary_items(id) on delete set null,
  place_id     uuid references places(id) on delete set null,
  kind         media_kind not null default 'photo',
  storage_path text not null,          -- user_id/trip_id/uuid.jpg
  thumb_path   text,
  width int, height int,
  caption      text check (char_length(caption) <= 500),
  taken_at     timestamptz,
  lat double precision, lng double precision,   -- só com opt-in explícito
  created_at   timestamptz not null default now()
);
create index on media (trip_id, created_at);
alter table trips add constraint trips_cover_media_fk
  foreign key (cover_media_id) references media(id) on delete set null;
```
Apagar a linha dispara limpeza do ficheiro no Storage (Edge Function/queue).

### journal_entries (diário)
```sql
create table journal_entries (
  id         uuid primary key default gen_random_uuid(),
  trip_id    uuid not null references trips(id) on delete cascade,
  author_id  uuid not null references profiles(id) on delete cascade,
  day_id     uuid references itinerary_days(id) on delete set null,
  body       text not null check (char_length(body) <= 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on journal_entries (trip_id, created_at);
```

### expense_categories / expenses
```sql
create table expense_categories (
  id       uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,  -- null = categoria global (seed)
  name     text not null,
  icon     text,
  unique nulls not distinct (owner_id, name)
);
-- seed: alojamento, voos, transportes, alimentação, atividades, compras, seguros, taxas, outros

create table expenses (
  id               uuid primary key default gen_random_uuid(),
  trip_id          uuid not null references trips(id) on delete cascade,
  created_by       uuid not null references profiles(id) on delete cascade,
  category_id      uuid not null references expense_categories(id) on delete restrict,
  amount_minor     bigint not null check (amount_minor >= 0),
  currency         char(3) not null,
  -- conversão para a moeda da viagem, congelada no registo
  amount_trip_minor bigint,
  fx_rate          numeric(18,8),
  fx_rate_date     date,
  spent_on         date not null,
  place_id         uuid references places(id) on delete set null,
  note             text check (char_length(note) <= 500),
  receipt_media_id uuid references media(id) on delete set null,
  created_at       timestamptz not null default now()
);
create index on expenses (trip_id, spent_on);
```

### exchange_rates
```sql
create table exchange_rates (
  base       char(3) not null,
  quote      char(3) not null,
  rate       numeric(18,8) not null,
  as_of      date not null,
  fetched_at timestamptz not null default now(),
  primary key (base, quote, as_of)
);
```

### checklist
```sql
create table checklist_items (
  id       uuid primary key default gen_random_uuid(),
  trip_id  uuid not null references trips(id) on delete cascade,
  text     text not null,
  is_done  boolean not null default false,
  position numeric not null
);
create index on checklist_items (trip_id, position);
```

### Social: ratings, likes, comments, favorites, collections
```sql
create table ratings (
  trip_id    uuid not null references trips(id) on delete cascade,
  user_id    uuid not null references profiles(id) on delete cascade,
  value      smallint not null check (value between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (trip_id, user_id)
);

create table likes (
  trip_id    uuid not null references trips(id) on delete cascade,
  user_id    uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (trip_id, user_id)
);

create table comments (
  id         uuid primary key default gen_random_uuid(),
  trip_id    uuid not null references trips(id) on delete cascade,
  author_id  uuid not null references profiles(id) on delete cascade,
  parent_id  uuid references comments(id) on delete cascade,   -- 1 nível de resposta
  body       text not null check (char_length(body) between 1 and 2000),
  deleted_at timestamptz,          -- soft delete: mantém a árvore de respostas
  created_at timestamptz not null default now()
);
create index on comments (trip_id, created_at desc);

create table favorites (
  user_id    uuid not null references profiles(id) on delete cascade,
  trip_id    uuid not null references trips(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, trip_id)
);

create table collections (
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid not null references profiles(id) on delete cascade,
  name       text not null check (char_length(name) between 1 and 60),
  is_private boolean not null default true,
  created_at timestamptz not null default now()
);
create table collection_items (
  collection_id uuid not null references collections(id) on delete cascade,
  trip_id       uuid not null references trips(id) on delete cascade,
  created_at    timestamptz not null default now(),
  primary key (collection_id, trip_id)
);
```
Contadores em `trips`/`profiles` mantidos por triggers `after insert/delete` (e `update` em ratings).

### trip_copies
```sql
create table trip_copies (
  id               uuid primary key default gen_random_uuid(),
  original_trip_id uuid references trips(id) on delete set null,  -- preserva métrica se original apagado
  original_owner   uuid references profiles(id) on delete set null,
  copied_trip_id   uuid not null references trips(id) on delete cascade,
  copied_by        uuid not null references profiles(id) on delete cascade,
  created_at       timestamptz not null default now()
);
create index on trip_copies (original_trip_id);
```
A cópia é feita pela função RPC `copy_trip(trip_id)` (`security definer`): valida `allow_copy` + visibilidade, copia trip → destinos → dias → itens → checklist (sem media, despesas nem interações), define `status='draft'`, `visibility='private'`, preenche `source_trip_id` e regista em `trip_copies`. Alterações no original nunca tocam na cópia.

### notifications
```sql
create table notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles(id) on delete cascade,  -- destinatário
  actor_id   uuid references profiles(id) on delete cascade,
  type       notif_type not null,
  trip_id    uuid references trips(id) on delete cascade,
  comment_id uuid references comments(id) on delete cascade,
  read_at    timestamptz,
  created_at timestamptz not null default now()
);
create index on notifications (user_id, created_at desc);
create index on notifications (user_id) where read_at is null;
```
Criadas por triggers (follow, like, comment, rating, cópia). Sem push no MVP.

### reports
```sql
create table reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references profiles(id) on delete cascade,
  target_type report_target not null,
  target_id   uuid not null,
  reason      text not null,       -- spam | inappropriate | copyright | other
  details     text check (char_length(details) <= 1000),
  status      report_status not null default 'open',
  created_at  timestamptz not null default now(),
  unique (reporter_id, target_type, target_id)
);
```
Moderação no MVP: N denúncias abertas sobre o mesmo alvo ⇒ conteúdo ocultado do feed/descoberta (flag) até revisão manual via Supabase Studio. Fila de moderação dedicada é pós-MVP.

## Regras de eliminação (resumo)

| Ação | Efeito |
|---|---|
| Eliminar conta | `auth.users` cascade → perfil, viagens, interações. Cópias feitas por **outros** sobrevivem (`source_trip_id`/`original_trip_id` ficam `null`). Ficheiros no Storage removidos por Edge Function. |
| Eliminar viagem | Cascade: dias, itens, despesas, media (+ ficheiros), comentários, gostos, avaliações, favoritos. `trip_copies.original_trip_id` → null. |
| Eliminar dia | Cascade nos itens; media do dia fica na viagem (`day_id` → null). |
| Eliminar comentário | Soft delete se tiver respostas; hard delete caso contrário. |
| Categoria de despesa em uso | `restrict` — não pode ser eliminada. |

RGPD: exportação de dados (Edge Function `export-data` → JSON + lista de ficheiros) e eliminação de conta com confirmação; consentimentos de câmara/localização pedidos em contexto; localização das fotos só com opt-in.

## Autorização (RLS) — política geral

Funções auxiliares (`security definer`, `stable`):

```sql
is_blocked(a uuid, b uuid)        -- bloqueio em qualquer direção
is_following(viewer uuid, owner uuid)  -- follow aceite
can_view_trip(t trips)            -- regra central de visibilidade
can_edit_trip(trip_id uuid)       -- linha em trip_participants com role owner/editor
```

`can_view_trip`: o dono (ou participante) vê sempre; `public` ⇒ todos exceto bloqueados e `status='draft'`; `followers` ⇒ seguidores aceites; `private` ⇒ só participantes. Perfil privado restringe também a listagem das suas viagens públicas? **Não** — viagem pública é pública; a privacidade do perfil controla quem o segue e o feed, não sobrepõe a visibilidade escolhida por viagem (decisão em [06-riscos-decisoes.md](06-riscos-decisoes.md)).

| Tabela | select | insert/update/delete |
|---|---|---|
| profiles | todos (campos públicos); bloqueados não | o próprio |
| follows | envolvidos | follower cria/apaga; followee aceita pendentes |
| trips | `can_view_trip` | `can_edit_trip` (hoje = dono) |
| dias/itens/checklist/destinos | via `can_view_trip` da viagem | `can_edit_trip` |
| expenses / journal | **só participantes** (dados sensíveis); agregados públicos expostos por view (`total_spent_minor`, custo/dia) quando o dono publica com "custos visíveis" | `can_edit_trip` |
| media | via `can_view_trip` + Storage policies alinhadas | dono |
| likes/ratings/favorites/comments | visíveis se a viagem for visível; autenticado para escrever; 1 rating por utilizador; autor não avalia a própria viagem (check) | autor da interação |
| notifications | destinatário | sistema (triggers); destinatário marca como lida |
| reports | reporter vê as suas | autenticado cria; staff gere |
| collections | dono + públicas | dono |
| exchange_rates / expense_categories globais | todos | só serviço/seed |

Notas de privacidade já refletidas no modelo:
- **Alojamentos**: itens `kind='accommodation'` em viagens públicas mostram por omissão apenas a zona (nome/cidade), nunca coordenadas exatas — flag `show_exact_location` por item, default `false` (adicionada na fase 3).
- Localização em `media` é opt-in e removível.
- Despesas nunca são públicas linha a linha; só agregados e só se o dono permitir.
