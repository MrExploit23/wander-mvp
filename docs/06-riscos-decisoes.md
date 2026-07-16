# 06 — Riscos, pressupostos e registo de decisões

## Riscos técnicos

| Risco | Impacto | Mitigação |
|---|---|---|
| **Custo da Places API** com crescimento de utilizadores | Fatura inesperada | Proxy em Edge Function com debounce, field masks mínimas, cache de `place_id`; interface `PlacesProvider` para trocar de fornecedor; alertas de orçamento na consola Google desde o dia 1 |
| Chaves de mapas expostas | Abuso de quota | Chave Android restringida por package+SHA-1; Places só no servidor; verificação do bundle na fase 3 |
| RLS mal desenhada | Fuga de dados privados (despesas, viagens privadas) | Políticas testadas por SQL no CI (utilizador A/B); regra "a BD é a fronteira"; revisão de segurança no fim das fases 2, 4 e 6 |
| Complexidade dos triggers de contadores | Contadores dessincronizados | Triggers simples e idempotentes; job de reconciliação; testes SQL |
| Drag-and-drop acessível em RN | UX frágil | `position` fracionária (1 update por movimento); alternativa com botões mover; testar cedo em dispositivos reais |
| Limites do plano gratuito Supabase (pausa por inatividade, 1 GB storage) | Interrupções em dev/beta | Aceitável em dev; orçamentar Pro (~25 USD/mês) antes de beta pública |
| Upload em redes móveis fracas | Fotos perdidas, frustração | Compressão agressiva no cliente, retry com backoff, fila de uploads pendentes |
| Dependência de dev builds (sem Expo Go) | Fricção no arranque | EAS dev builds partilháveis; documentar no README |
| Performance da pesquisa com filtros combinados | Descoberta lenta | Índices dedicados + seed sintético de 10k viagens com `explain analyze` na fase 7 |

## Riscos de produto

| Risco | Mitigação |
|---|---|
| **Arranque a frio da rede social** (feed vazio sem utilizadores) | O produto é útil a solo (planear + despesas + diário); descoberta não depende de quem sigo; conteúdo seed curado no lançamento |
| Poucas viagens com custos reais (o diferencial) | Registo de despesas sem fricção (fase 5 caprichada); filtro "custos verificados" dá visibilidade extra a quem documenta |
| Avaliações enviesadas com poucos votos | Classificação ponderada (m=5, média global) + mostrar sempre o nº de avaliações |
| Conteúdo impróprio ao abrir a comunidade | Denúncias + ocultação automática por acumulação + revisão manual; requisito das lojas (UGC exige mecanismo de report e block — coberto no MVP) |
| Scope creep (a lista de funcionalidades é enorme) | Fases fechadas e verificáveis; pós-MVP explícito; alterações passam pelo backlog |

## Pressupostos assumidos

1. Equipa pequena (1 dev + o Claude); orçamento de infraestrutura mínimo até haver tração.
2. Mercado inicial: Portugal + público internacional em inglês (daí pt-PT/en).
3. Contas necessárias a criar pelo dono do projeto: Supabase, Google Cloud (Maps/Places), Apple Developer (99 USD/ano), Google Play (25 USD), Expo/EAS.
4. Sem monetização no MVP (links de reserva são informativos, não afiliados — se vierem a ser, marcar como tal).

## Registo de decisões (ADR curto)

| # | Decisão | Alternativas | Justificação |
|---|---|---|---|
| D1 | Expo + Supabase | Backend próprio (NestJS), Firebase | Repo vazio; velocidade de MVP; RLS dá autorização séria no servidor; Postgres relacional serve bem este domínio; Firebase (NoSQL) encaixa mal em itinerários relacionais |
| D2 | `react-native-maps` (Apple/Google) | Mapbox | Custo zero de renderização e aspeto nativo; Mapbox fica como alternativa se precisarmos de tiles offline ou estilo próprio |
| D3 | Places do Google via Edge Function | Pesquisa OSM/Nominatim | Qualidade de dados muito superior para POIs de viagem; risco de custo mitigado por proxy+cache+abstração |
| D4 | Dinheiro em `bigint` (cêntimos) | `numeric` | Inequívoco, rápido, sem arredondamentos surpresa; `numeric` só nas taxas de câmbio |
| D5 | Sem vídeos no MVP | Incluir vídeos | Custo de storage/transcoding/moderação alto; fotos cobrem o valor central; modelo de dados já prevê (`media_kind`) |
| D6 | Visibilidade por viagem prevalece sobre perfil privado | Perfil privado esconder tudo | Modelo mais previsível: o utilizador escolhe por viagem; perfil privado controla follows/feed. Revisitar com feedback |
| D7 | Notificações in-app no MVP; push depois | Push desde já | Push exige infra e pedidos de permissão cedo; in-app cobre o loop social inicial |
| D8 | `trip_participants` desde a fase 2 | Adicionar na colaboração | Escrever políticas de escrita contra participantes desde já evita reescrever RLS na colaboração |
| D9 | Comentários com 1 nível de respostas | Árvore ilimitada | Simplicidade de UI e paginação |
| D10 | E2E com Maestro | Detox | Setup muito mais simples com Expo; YAML legível |
| D11 | Sem PostGIS no MVP | PostGIS desde já | Bounding box em lat/lng chega para "pontos do itinerário"; ativar quando houver pesquisa por raio |

## Decisões em aberto (não bloqueiam as fases 0–2)

1. **Nome do produto** — "Wander" é provisório; verificar disponibilidade nas lojas antes da fase 10.
2. **Sentry na fase 10** — única dependência fora da lista base; confirmar antes de instalar.
3. **Página web pública mínima para partilha por link** (fase 10) — deep link só funciona com a app instalada; decidir entre landing estática ou adiar.
4. **Threshold de ocultação por denúncias** — começar com 3 denúncias únicas; ajustar com dados.
