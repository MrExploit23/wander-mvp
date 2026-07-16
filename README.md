# Wander — rede social para viajantes

Aplicação móvel (iOS e Android) onde os utilizadores criam, documentam, descobrem, avaliam, partilham e copiam viagens e itinerários.

> Estado atual: **protótipo navegável** (frontend com dados fictícios, sem backend). Os documentos abaixo definem o produto, a arquitetura e o plano de implementação; o código atual corresponde à interface do MVP e servirá de base às fases seguintes.

## Documentação

| Documento | Conteúdo |
|---|---|
| [01-produto.md](docs/01-produto.md) | Visão, personas, jornadas, funcionalidades MVP e pós-MVP |
| [02-stack-arquitetura.md](docs/02-stack-arquitetura.md) | Stack recomendada, arquitetura, mapas, fotografias, autenticação, variáveis de ambiente |
| [03-modelo-dados.md](docs/03-modelo-dados.md) | Modelo de dados, relações, índices, regras de eliminação, políticas RLS |
| [04-ecras-navegacao.md](docs/04-ecras-navegacao.md) | Mapa de ecrãs, navegação e princípios do design system |
| [05-plano-fases.md](docs/05-plano-fases.md) | Plano de desenvolvimento por fases, critérios de aceitação, complexidade, backlog |
| [06-riscos-decisoes.md](docs/06-riscos-decisoes.md) | Riscos, pressupostos e registo de decisões |

## Stack (resumo)

- **App**: React Native + Expo (TypeScript estrito), Expo Router, TanStack Query, Zustand, React Hook Form + Zod, i18next (pt-PT / en)
- **Backend**: Supabase (PostgreSQL + RLS, Auth, Storage, Edge Functions), migrações versionadas via Supabase CLI
- **Mapas**: `react-native-maps` (Apple Maps no iOS, Google Maps no Android); pesquisa de POIs através de Edge Function (chave nunca exposta no cliente)
- **Testes**: Jest + React Native Testing Library; Maestro para E2E dos fluxos críticos

## Executar o protótipo

```bash
npm install
npm run web        # pré-visualização no browser (viewport móvel)
npm start          # QR code para Expo Go / dev build no telemóvel
npm run lint && npm run typecheck
```

O protótipo é apenas interface: autenticação, cópia de viagens, gostos e comentários são simulados com dados em `src/mocks/`. O mapa é uma representação estática (o `react-native-maps` entra na fase 3). As variáveis de ambiente da versão final estão documentadas em [02-stack-arquitetura.md](docs/02-stack-arquitetura.md).

### Estrutura

```
src/app/            # ecrãs (Expo Router): (auth), (tabs), trip/[id], user/[username]…
src/components/ui/  # design system: botões, cartões, chips, estados vazios…
src/features/trip/  # separadores do detalhe: itinerário, mapa, fotos, despesas
src/lib/            # tema (claro/escuro), i18n (pt/en), formatação de dinheiro/datas
src/mocks/          # dados fictícios que alimentam todos os ecrãs
src/stores/         # preferências (tema, idioma, sessão simulada)
```
