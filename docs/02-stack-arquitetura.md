# 02 — Stack e arquitetura

## Stack recomendada

| Camada | Escolha | Porquê |
|---|---|---|
| App | **React Native + Expo (TypeScript estrito)** | Uma base de código para iOS/Android; Expo dá câmara, galeria, localização, secure store e builds (EAS) sem código nativo manual. Alinhado com a preferência inicial. |
| Navegação | **Expo Router** | Navegação por ficheiros, deep links (reset de palavra-passe, partilha) e tabs/stacks tipados. |
| Dados remotos | **TanStack Query v5** | Cache, paginação infinita, estados de carregamento/erro, retry e invalidação — cobre a maioria do "estado global". |
| Estado local | **Zustand** (mínimo) | Apenas para estado de UI transversal (ex.: rascunho do wizard de criação). Tudo o que é servidor fica no TanStack Query. |
| Formulários | **React Hook Form + Zod** | Validação por schema partilhada entre formulários e camada de serviços. |
| i18n | **i18next + react-i18next + expo-localization** | pt-PT e en desde o início; zero texto fixo nos componentes. |
| Backend | **Supabase** (PostgreSQL, Auth, Storage, Edge Functions) | Postgres com RLS dá autorização no servidor "de borla"; Auth cobre email + Google + Apple; Storage para imagens; Edge Functions para proxies de APIs externas. Evita construir e operar um backend próprio no MVP. |
| Migrações | **Supabase CLI** (`supabase/migrations`) | Migrações SQL versionadas no repositório; ambiente local com `supabase start`. |
| Mapas | **react-native-maps** + POIs via Edge Function | Ver secção "Mapas" abaixo. |
| Imagens | **expo-image** (cache) + **expo-image-manipulator** (compressão) | Ver secção "Fotografias". |
| Testes | **Jest + React Native Testing Library**; **Maestro** (E2E) | Unitários/integração no CI; E2E para login, criar viagem, registar despesa, copiar itinerário. |
| Qualidade | ESLint + Prettier + `tsc --noEmit` no CI (GitHub Actions) | Verificações em todas as fases. |

**Versões**: fixar a versão estável mais recente do Expo SDK no momento do `create-expo-app` e usar `npx expo install` para todas as dependências nativas (garante compatibilidade de versões com o SDK). Não adicionar dependências fora desta lista sem justificação registada em [06-riscos-decisoes.md](06-riscos-decisoes.md).

**Nota**: como usamos mapas e login nativo Google/Apple, o desenvolvimento usa **development builds (EAS)** e não o Expo Go.

## Arquitetura da aplicação

Organização por funcionalidade, com separação entre UI, domínio e acesso a dados:

```
app/                      # Expo Router — apenas ecrãs e layouts (UI fina)
  (auth)/                 # login, registo, recuperação
  (tabs)/
    index.tsx             # Início (feed)
    explore.tsx           # Explorar
    create.tsx            # Criar viagem (entrada do wizard)
    saved.tsx             # Viagens guardadas
    profile.tsx           # Perfil
  trip/[id]/              # detalhe, itinerário, mapa, despesas, fotos, editar
  user/[username].tsx
  settings/
src/
  features/<feature>/     # trips, itinerary, expenses, media, social, search, profile...
    components/           # componentes específicos da feature
    hooks/                # useTripQuery, useCreateTrip... (TanStack Query)
    api.ts                # única camada que fala com o Supabase
    schemas.ts            # Zod: validação e tipos de domínio
  components/ui/          # design system: Button, Card, Input, EmptyState, ErrorState...
  lib/                    # supabase client, i18n, theme, money, dates, logger
  providers/              # interfaces p/ serviços externos (PlacesProvider, FxRatesProvider)
  stores/                 # Zustand (mínimo)
supabase/
  migrations/             # SQL versionado
  functions/              # Edge Functions (places-search, fx-rates, export-data)
  seed.sql
docs/
```

Regras de arquitetura:

- **Ecrãs não falam com o Supabase diretamente** — só através dos hooks/api da feature. Serviços externos (mapas, câmbios) ficam atrás de interfaces em `providers/` para poderem ser trocados.
- **Validação dupla**: Zod no cliente; constraints + RLS + triggers no Postgres. A base de dados é a fronteira de segurança — o cliente nunca é confiável.
- **Erros centralizados**: um `AppError` normalizado na camada api, mapeado para mensagens traduzidas; logs sem dados pessoais nem tokens.
- **Paginação**: keyset (cursor `created_at + id`) em feed, comentários, pesquisa e notificações, via `useInfiniteQuery`.
- **Dinheiro**: valores sempre em **unidades mínimas (`bigint`, cêntimos)** + código de moeda ISO 4217. Formatação com `Intl.NumberFormat`. Nunca floats.

## Autenticação e autorização

- **Autenticação**: Supabase Auth — email/palavra-passe com verificação de email; Sign in with Google e **Sign in with Apple** (obrigatório na App Store quando existe login social de terceiros); recuperação de palavra-passe por deep link (Expo Router + scheme da app). Sessão persistida com `expo-secure-store`.
- **Autorização**: **Row Level Security no Postgres** em todas as tabelas. Esconder botões é UX; a segurança está nas políticas (detalhe em [03-modelo-dados.md](03-modelo-dados.md)). Operações compostas sensíveis (copiar viagem, eliminar conta, exportar dados) são funções RPC `security definer` ou Edge Functions, nunca lógica de cliente.
- **Rate limiting / anti-abuso**: limites do Supabase Auth para tentativas de login; para comentários/avaliações/denúncias, triggers de limitação simples no Postgres no MVP (ex.: máx. N comentários/minuto por utilizador), a evoluir para Edge Functions se necessário.

## Mapas e pontos de interesse

**Decisão**: `react-native-maps` para renderização — **Apple Maps no iOS** (gratuito) e **Google Maps SDK no Android**.

Implicações de custo e segurança:

- **Renderização**: Apple Maps não tem custo. O Maps SDK nativo do Google para Android não tem custo por visualização de mapa. Custo de renderização no MVP: **≈ 0 €**.
- **Chave do Google Maps (Android)**: vai no build via `app.config.ts` + variável de ambiente, **restringida por package name + assinatura SHA-1** na consola Google — mesmo embutida no binário, só funciona na nossa app. Nunca em repositório.
- **Pesquisa de POIs (o custo real)**: a Places API do Google é paga por pedido. Para controlar custo e não expor a chave: todas as pesquisas passam por uma **Edge Function `places-search`** (chave só no servidor), com debounce no cliente, *field masks* mínimas e cache dos resultados na nossa tabela `places` (guardamos o `place_id` — permitido indefinidamente pelos termos do Google — mais os dados que o utilizador confirma ao adicionar ao itinerário). O fornecedor fica atrás da interface `PlacesProvider`, para podermos trocar para Mapbox Search ou Foursquare se o custo justificar.
- **Clustering**: `react-native-maps` + módulo de clustering leve (avaliar `react-native-map-clustering` na fase 3; se a qualidade não servir, clustering próprio por grelha).
- **Navegação externa**: deep links `maps://` / `google.navigation:` / URL universal do Google Maps — sem custo.
- **Offline básico**: sem tiles offline no MVP (caro/complexo); o que fica offline é o **itinerário em cache** (dados + lista de pontos), com o mapa a exigir ligação.

## Fotografias: armazenamento e otimização

1. **Captura/seleção**: `expo-camera` / `expo-image-picker`, com pedido de consentimento explícito e ecrãs de justificação antes das permissões de câmara e localização.
2. **Processamento no dispositivo** (antes do upload): redimensionar para máx. 2048 px no lado maior, JPEG qualidade ~0,8, via `expo-image-manipulator` — o re-encode **remove os metadados EXIF, incluindo GPS** (verificado por teste na fase 4). Gerar também miniatura de 400 px. A localização só é associada à fotografia se o utilizador optar explicitamente, e é guardada na nossa base de dados (não no ficheiro).
3. **Upload**: bucket privado `media` no Supabase Storage, caminho `user_id/trip_id/uuid.jpg`. Políticas de Storage validam dono, tipo MIME (`image/jpeg`, `image/png`, `image/webp`) e tamanho (≤ 10 MB); validação espelhada no cliente.
4. **Entrega**: URLs assinados com TTL longo (7 dias), renderização com `expo-image` (cache em disco e memória). Miniaturas nas listas; imagem completa só no detalhe.
5. **Custo**: plano gratuito do Supabase (1 GB storage) chega para desenvolvimento; em produção o Pro (100 GB) — o pré-redimensionamento no cliente é o que mantém o custo controlado. Transformações de imagem do lado do servidor ficam para depois, se necessário.

## Conversão de moeda

Edge Function `fx-rates` agendada (diária) que obtém taxas de uma fonte gratuita baseada no BCE (ex.: frankfurter.app) e grava em `exchange_rates` com `fetched_at`. A app converte com a taxa mais recente disponível e **mostra sempre a data da taxa**. Sem chamadas a APIs de câmbio a partir do cliente.

## Variáveis de ambiente

| Variável | Onde | Descrição |
|---|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | app | URL do projeto Supabase (pública por natureza) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | app | Chave anónima (segura porque a autorização está no RLS) |
| `GOOGLE_MAPS_ANDROID_API_KEY` | build (EAS secret) | Chave do SDK de mapas Android, restringida por app |
| `GOOGLE_PLACES_API_KEY` | Edge Function (secret) | Nunca presente no cliente |
| `FX_API_URL` | Edge Function | Fonte de taxas de câmbio |

`.env` no `.gitignore`; `.env.example` documentado no repositório; segredos de build em EAS Secrets; segredos de servidor em Supabase secrets.

## Testes e CI

- **Unitários**: lógica de domínio (dinheiro, datas, classificação ponderada, schemas Zod).
- **Integração**: hooks + componentes com React Native Testing Library; políticas RLS testadas com SQL contra o Supabase local (scripts em `supabase/tests`).
- **E2E (Maestro)**: registo/login, criar viagem com itinerário, registar despesa, copiar viagem.
- **CI (GitHub Actions)**: `lint` + `typecheck` + `test` em cada push; builds via EAS.
