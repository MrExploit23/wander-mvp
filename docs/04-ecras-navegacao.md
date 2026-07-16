# 04 — Mapa de ecrãs, navegação e design system

## Navegação principal

Tab bar com 5 destinos (Expo Router — grupo `(tabs)`):

1. **Início** — feed dos seguidos
2. **Explorar** — descoberta + pesquisa
3. **Criar** — botão central destacado (abre o wizard em modal)
4. **Guardadas** — favoritos e coleções + as minhas viagens em rascunho/curso
5. **Perfil** — o próprio perfil e definições

## Mapa de ecrãs

```
(auth)
├── welcome            # proposta de valor + entrar/registar
├── sign-in            # email/palavra-passe + Google + Apple
├── sign-up            # + aceitação de termos
├── forgot-password    # pedido de email
├── reset-password     # via deep link
└── onboarding         # nome de utilizador, país, interesses (1x após registo)

(tabs)
├── Início
│   ├── feed (viagens de seguidos; estado vazio → sugerir Explorar)
│   └── notificações (sino no header; lista + marcar como lidas)
├── Explorar
│   ├── descoberta (populares/recentes, por tipo de viagem)
│   ├── pesquisa (barra + ecrã de filtros: destino, orçamento, duração,
│   │            datas/época, viajantes, tipo, avaliação, estilo, "custos reais")
│   └── resultados (lista com ordenação; paginação infinita)
├── Criar  → modal wizard
│   ├── passo 1: título, destino(s), datas, viajantes
│   ├── passo 2: tipo, estilo, moeda, orçamento
│   └── passo 3: visibilidade, permitir cópia → cria rascunho → abre editor
├── Guardadas
│   ├── separador "As minhas" (rascunho / planeada / em curso / concluída)
│   ├── separador "Favoritos"
│   └── coleções (criar, renomear, eliminar)
└── Perfil
    ├── cabeçalho (foto, bio, estatísticas, seguir/seguido)
    ├── grelha/lista de viagens publicadas
    └── definições
        ├── editar perfil
        ├── privacidade (perfil privado, pedidos pendentes, bloqueados)
        ├── notificações
        ├── idioma e tema
        └── conta (exportar dados, eliminar conta)

trip/[id]              # detalhe da viagem (próprio ou de terceiros)
├── header: capa, título, autor, datas, tipos, avaliação, custo real/pessoa/dia
├── ações: gostar, comentar, favorito/coleção, copiar, partilhar, denunciar
├── separadores:
│   ├── Itinerário (dias → itens; drag-and-drop no modo edição)
│   ├── Mapa (pontos + rota do dia selecionado; abrir navegação externa)
│   ├── Fotos & Diário (galeria por dia + entradas de diário)
│   └── Despesas (só participantes; resumo público opcional p/ visitantes)
├── comments/          # lista + composer (paginada)
├── edit/              # metadados da viagem
├── day/[dayId]        # editor do dia: itens, adicionar local (pesquisa/mapa/custom)
├── expense/new|[id]   # formulário de despesa (+ comprovativo)
├── checklist
└── copy-confirm       # resumo do que será copiado + atribuição

user/[username]        # perfil de terceiros (respeita privacidade/bloqueio)
place/[id]             # detalhe de local: mapa, fotos, notas, custos associados
report/[type]/[id]     # formulário de denúncia
```

## Estados obrigatórios em todos os ecrãs de dados

- **Carregamento**: skeletons (não spinners genéricos) nas listas; placeholders `expo-image` nas imagens.
- **Vazio**: ilustração + texto + ação (ex.: feed vazio → "Explora viagens populares").
- **Erro**: mensagem amigável traduzida + botão repetir; erros de validação junto ao campo.
- **Offline**: banner global de ligação; viagens guardadas/favoritas consultáveis a partir da cache (TanStack Query persistida); escrita bloqueada com aviso claro (fila de escrita offline é pós-MVP).
- **Sucesso**: toasts discretos; confirmação explícita (dialog) antes de ações destrutivas — eliminar viagem/dia/despesa/conta, remover seguidor, bloquear.

## Design system

- **Tokens** (`src/lib/theme`): cores semânticas (fundo, superfície, texto, primária, sucesso/erro/aviso), espaçamento em escala de 4 pt, raios, tipografia escalável (respeita o tamanho de letra do sistema).
- **Modo claro/escuro**: automático pelo sistema + override manual nas definições; todas as cores via tokens, nunca hex nos componentes.
- **Componentes base** (`src/components/ui`): Button, IconButton, Input, Select, Chip, Card, Avatar, Badge, Sheet, Dialog, Toast, Tabs, EmptyState, ErrorState, Skeleton, MoneyText, RatingStars, UserRow, TripCard.
- **Acessibilidade**: contraste AA; alvos de toque ≥ 44 pt; `accessibilityLabel`/`Role` em todos os interativos; drag-and-drop com alternativa acessível (botões mover cima/baixo); informação nunca só por cor (ex.: estado da viagem = cor **+** etiqueta; orçamento excedido = cor **+** ícone + texto).
- **i18n**: `t('feature.chave')` em todo o texto; pt-PT e en em `src/lib/i18n/locales`; datas/moedas via `Intl` com o locale ativo.
- **Tom visual**: limpo e fotográfico — as imagens das viagens são o herói; UI neutra com uma cor primária forte; cartões grandes com capa, título, autor, custo/pessoa e avaliação.
- **Identidade (logo W)**: a marca é o gradiente azul → turquesa do logo (`#3E8DD6 → #3BBFAD` no claro, `#5AA7EA → #4FD4C0` no escuro), aplicado a botões primários, badge "Custos reais", botão Criar e ao próprio logo. Cor primária de interação: azul `#2A72B5` (claro) / `#5AA7EA` (escuro); neutros com subtom azul. Tokens em `src/lib/theme.ts`.
