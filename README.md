# Wander — rede social para viajantes

Aplicação móvel (iOS e Android) onde os utilizadores criam, documentam, descobrem, avaliam, partilham e copiam viagens e itinerários.

> Estado atual: **MVP visual navegável e publicado** (frontend com dados fictícios, sem backend). O foco desta versão é apresentar o conceito, os principais percursos e a qualidade visual do produto.

**Demo pública:** [mrexploit23.github.io/wander-mvp](https://mrexploit23.github.io/wander-mvp/)

## Progresso do MVP

Última atualização: **16 de julho de 2026**

| Área | Estado | Implementado nesta versão |
|---|---|---|
| Fundação Expo | ✅ Concluído para o protótipo | Expo SDK 57, TypeScript estrito, Expo Router e estrutura modular |
| Identidade visual | ✅ Concluído | Paleta premium, tipografia, espaçamento, raios, sombras, estados e hierarquia consistentes |
| Design system | ✅ Concluído | Botões, inputs, chips, avatares, cartões, listas, tabs, estados vazios e componentes de ecrã reutilizáveis |
| Entrada e autenticação visual | ✅ Concluído | Welcome, criar conta, entrar e recuperar palavra-passe; autenticação ainda simulada |
| Navegação principal | ✅ Concluído para apresentação | Feed, Explorar, Criar, Guardadas e Perfil |
| Descoberta e social | ✅ Concluído visualmente | Pesquisa, notificações, perfis públicos, gostos, comentários e avaliações simulados |
| Viagens | ✅ Concluído visualmente | Detalhe da viagem, itinerário, mapa ilustrativo, fotografias, despesas e cópia de itinerário |
| Preferências | ✅ Concluído visualmente | Tema claro/escuro, idioma português/inglês e sessão simulada com Zustand |
| Conteúdo de demonstração | ✅ Concluído | Dados fictícios realistas para viagens, autores, destinos, custos e interações |
| Qualidade técnica | ✅ Validado | `npm run lint`, `npm run typecheck` e exportação web estática sem erros |
| Publicação web | ✅ Online | Repositório público, GitHub Pages, HTTPS e configuração do subdiretório `/wander-mvp` |
| Backend e dados reais | ⏳ Pendente | Supabase, autenticação real, base de dados, storage, RLS e sincronização |
| Funcionalidades nativas | ⏳ Pendente | Mapas reais, câmara, uploads, notificações push e builds para as lojas |
| Testes e lançamento | ⏳ Pendente | Testes unitários/E2E, acessibilidade completa, performance, analytics e preparação das stores |

### Alterações implementadas

- Auditoria visual completa do MVP com foco exclusivo na apresentação.
- Reformulação visual para uma experiência mais natural, coerente e premium.
- Nova direção editorial baseada em fotografia: fundo branco, tipografia preta mais forte, cartões full-image com informação sobreposta e navegação inferior minimalista.
- Feed movido para a rota dedicada `/home`, evitando conflitos entre a landing page pública e a navegação autenticada do protótipo.
- Criação e normalização do design system e dos componentes reutilizáveis.
- Implementação dos principais ecrãs e percursos da rede social de viagens.
- Inclusão de estados vazios, microcopy, feedback visual e conteúdo fictício credível.
- Suporte de tema claro/escuro e internacionalização em português e inglês.
- Preparação da versão web estática com 27 rotas exportadas.
- Publicação do código no repositório público `MrExploit23/wander-mvp`.
- Publicação da demo no GitHub Pages com HTTPS.
- Correção da página inicial para abrir diretamente no ecrã de boas-vindas em alojamento estático.
- Exclusão de configurações locais do editor através do `.gitignore`.

### Próximo marco recomendado

Transformar o protótipo visual num MVP funcional, começando por **Supabase + autenticação real + perfis**, sem alterar o visual já aprovado. O plano detalhado continua em [05-plano-fases.md](docs/05-plano-fases.md).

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
