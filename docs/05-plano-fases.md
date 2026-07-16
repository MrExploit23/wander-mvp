# 05 — Plano de implementação por fases

Cada fase termina **verde**: `lint + typecheck + testes` a passar, estados de erro/carregamento/vazio incluídos, e um resumo do que ficou feito e pendente. Nenhuma fase seguinte começa com a anterior partida.

Complexidade relativa: **S** (horas), **M** (1–2 dias), **L** (3–5 dias), **XL** (>1 semana), assumindo um programador.

---

## Fase 0 — Fundação (L)
**Objetivo**: esqueleto end-to-end a compilar, testar e falar com o Supabase local.

Inclui: `create-expo-app` (TypeScript estrito), Expo Router com tabs e grupo `(auth)`, ESLint/Prettier, Jest + RNTL, i18next (pt-PT/en), tema claro/escuro + tokens, componentes ui base (Button, Input, Card, EmptyState, ErrorState, Skeleton), cliente Supabase + TanStack Query providers, Supabase CLI com primeira migração (profiles + trigger), `.env.example`, GitHub Actions (lint/typecheck/test), git init + estrutura de pastas de `02-stack-arquitetura.md`.

**Aceitação**: app arranca em dev build iOS/Android com 5 tabs e ecrã welcome; troca de idioma e tema funciona; `npm run lint && npm run typecheck && npm test` verdes no CI; `supabase start` + `supabase db reset` aplicam migrações sem erros.

## Fase 1 — Autenticação e perfil (L)
**Objetivo**: jornada J5 mínima — entrar, ter identidade, sair.

Inclui: registo/login email com verificação, recuperação por deep link, Google + Apple sign-in, onboarding (username, país, interesses), editar perfil com upload de avatar (pipeline de compressão da fase 4 em versão mínima), ecrã de perfil com estatísticas (zeros), definições base (idioma, tema, terminar sessão), RLS de `profiles`.

**Aceitação**: consigo registar-me, verificar email, sair e voltar a entrar; recuperar palavra-passe por link abre a app; username duplicado dá erro amigável; perfil de outro utilizador não é editável (testado ao nível de RLS, não só UI); sessão sobrevive a reinício da app; E2E Maestro do login a passar.

## Fase 2 — Viagens e itinerário (XL)
**Objetivo**: jornada J2 completa, ainda sem mapa nem fotos.

Inclui: migrações trips/destinations/days/items/checklist/participants + RLS; wizard de criação; editor de itinerário (dias, itens tipificados, horas, notas, links de reserva marcados); drag-and-drop com `position` fracionária + alternativa acessível; checklist; estados da viagem; visibilidade; "As minhas viagens" no tab Guardadas; eliminação com confirmação.

**Aceitação**: criar viagem de 5 dias com 10 itens em <3 min; reordenar itens e dias persiste e sobrevive a refresh; utilizador B não vê viagem privada de A nem por URL direto (teste RLS); rascunhos nunca aparecem fora do dono; testes de integração do editor verdes.

## Fase 3 — Mapa e locais (L)
**Objetivo**: jornada J2 com locais reais no mapa.

Inclui: `react-native-maps` (dev build), Edge Function `places-search` (proxy Google Places + cache em `places`), adicionar local a item por pesquisa/toque no mapa/ponto personalizado, separador Mapa no detalhe (pontos do dia, polyline simples, clustering), abrir em app de navegação externa, flag `show_exact_location` para alojamentos.

**Aceitação**: pesquisar "Mosteiro dos Jerónimos" e adicioná-lo a um dia coloca-o no mapa; chave Places nunca presente no bundle (verificado por inspeção do build); 30 pontos próximos agrupam; alojamento em viagem pública não expõe coordenadas exatas por omissão; sem ligação, o separador Mapa mostra estado offline e a lista de pontos continua legível.

## Fase 4 — Fotografias e diário (L)
**Objetivo**: jornada J3 (registo visual).

Inclui: câmara/galeria com consentimento em contexto, compressão + miniatura + remoção EXIF (com teste que injeta EXIF GPS e verifica remoção), upload com progresso e retry, associação a dia/item/local, legendas, opt-in de localização, galeria no detalhe, capa da viagem, diário (entradas por dia), Storage policies (tipo/tamanho/dono), limpeza de ficheiros ao apagar.

**Aceitação**: foto de 12 MP fica ≤ ~500 KB e sem GPS no ficheiro; upload interrompido recupera; galeria pagina; negar permissão de câmara mostra estado explicativo, não crash; utilizador B não lê ficheiros de viagem privada de A (teste às Storage policies).

## Fase 5 — Despesas (L)
**Objetivo**: jornada J3 (dinheiro) — a base do diferencial "custos reais".

Inclui: migrações expenses/categories/exchange_rates + seed; Edge Function `fx-rates` diária; formulário de despesa (valor em cêntimos, moeda, categoria, data, local, nota, comprovativo); categorias personalizadas; resumo (total, por pessoa, por dia, por categoria, planeado vs. real com data da taxa); `total_spent_minor` por trigger; view de agregados públicos opt-in.

**Aceitação**: despesa de 12,50 € guarda 1250; viagem em EUR com despesa em THB converte e mostra "taxa de {data}"; totais batem certo com arredondamento correto (testes unitários de dinheiro); despesas de outros nunca legíveis (RLS); resumo com 0 despesas mostra estado vazio.

## Fase 6 — Social: feed, follows e interações (XL)
**Objetivo**: jornada J4 completa.

Inclui: migrações follows/blocked/likes/comments/ratings/favorites/notifications + triggers de contadores e notificações; publicar viagem; detalhe para visitantes (respeitando visibilidade); feed dos seguidos (keyset pagination); seguir/deixar de seguir + aprovação em perfis privados; gostos, comentários (1 nível de respostas, soft delete), avaliações 1–5 com ponderação; favoritos e coleções; ecrã de notificações; rate limiting básico de comentários.

**Aceitação**: publicar torna a viagem visível no feed dos seguidores em <5 s (refetch); perfil privado exige aprovação e o pendente não vê conteúdo "followers"; autor não avalia a própria viagem; média ponderada ordena razoavelmente com poucos votos (teste unitário); feed pagina sem duplicados nem saltos; bloqueio esconde conteúdo nos dois sentidos.

## Fase 7 — Pesquisa e descoberta (L)
**Objetivo**: jornada J1 (primeira metade) e J4 (descoberta).

Inclui: descoberta (populares por classificação ponderada + recentes, por tipo); pesquisa full-text em título/descrição/destinos; filtros (orçamento min/máx, duração, datas/época, viajantes, tipo, avaliação mínima, estilo, "só com custos reais"); ordenações (relevância, preço/pessoa, avaliação, duração, popularidade); índices correspondentes; contagem de visualizações.

**Aceitação**: pesquisa "Tailândia" com orçamento ≤1500 €/pessoa e 10–15 dias devolve só resultados que cumprem tudo; filtros ativos visíveis e removíveis um a um; resultados <1 s com 10k viagens sintéticas (seed de teste com `explain analyze` nos índices); zero resultados mostra sugestões de alargar filtros.

## Fase 8 — Copiar itinerário (M)
**Objetivo**: fechar a jornada J1 — o diferencial do produto.

Inclui: RPC `copy_trip` transacional; UI de confirmação (o que é/não é copiado); badge de atribuição "Baseada em X de Y" com link; `allow_copy` nas definições da viagem; `copies_count`; notificação ao autor.

**Aceitação**: cópia de viagem de 14 dias fica completa (dias, itens, checklist, destinos) em rascunho privado, sem fotos/despesas/interações; editar a cópia não toca no original e vice-versa; viagem com `allow_copy=false` não expõe a ação e a RPC recusa (testado por chamada direta); atribuição sobrevive à eliminação do original ("viagem original já não disponível").

## Fase 9 — Privacidade, moderação e RGPD (M)
**Objetivo**: jornada J5 completa; requisitos de loja e legais.

Inclui: bloquear/desbloquear com efeitos totais; denunciar viagem/comentário/perfil/foto; ocultação automática por acumulação de denúncias; exportar dados (Edge Function → JSON por email/download); eliminar conta (confirmação forte, remove ficheiros); ecrã de privacidade consolidado; política de privacidade e termos (links); revisão final de consentimentos.

**Aceitação**: bloqueio remove follows e esconde conteúdo bilateralmente; denúncia repetida do mesmo alvo pelo mesmo utilizador não duplica; conta eliminada não deixa dados pessoais órfãos (verificação por query); exportação contém viagens, despesas, comentários e fotos do próprio.

## Fase 10 — Polimento e preparação de lançamento (M)
Inclui: cache offline de viagens guardadas (persistência TanStack Query), partilha por link (URL universal + ecrã público mínimo ou store link), revisão de acessibilidade (leitor de ecrã nos fluxos críticos), performance (listas, imagens), crash reporting (Sentry — única dependência nova, a confirmar), E2E Maestro completo, builds EAS de produção, fichas das lojas.

**Aceitação**: fluxo completo J1–J4 percorrível com VoiceOver/TalkBack; viagem favorita consultável em modo avião; suite E2E verde; build de produção instala e arranca limpo em ambos os sistemas.

---

## Backlog priorizado (pós-fase 10)

1. Notificações push (expo-notifications)
2. Colaboração: convites + papéis (a arquitetura já suporta via `trip_participants`)
3. Divisão de despesas entre participantes
4. Exportação PDF e calendário (.ics)
5. Recomendações por interesses/orçamento
6. Vídeos em media
7. Alertas de atualização de itinerários guardados; dashboard de métricas para autores
8. Votações em viagens colaborativas
9. Badges/conquistas
10. Fila de moderação dedicada + deteção automática de conteúdo

## Estimativa relativa por funcionalidade (MVP)

| Funcionalidade | Complexidade | Risco técnico |
|---|---|---|
| Fundação (F0) | L | baixo |
| Auth email + Google + Apple | L | médio (config nativa dos providers) |
| CRUD viagem + itinerário + drag-and-drop | XL | médio (UX de reordenação) |
| Mapa + POIs | L | **alto** (custos Places, chaves, clustering) |
| Fotografias + EXIF + Storage | L | médio (pipeline e políticas) |
| Despesas + câmbio | L | baixo (bem definido) |
| Feed + follows + interações | XL | médio (triggers, paginação, privacidade) |
| Pesquisa + filtros | L | médio (performance dos índices) |
| Copiar itinerário | M | baixo (RPC transacional) |
| Privacidade/RGPD/moderação | M | médio (abrangência) |
| i18n + tema + acessibilidade | transversal | baixo |
