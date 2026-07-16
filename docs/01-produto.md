# 01 — Produto: visão, personas, jornadas e funcionalidades

## Resumo do produto

**Wander** é uma rede social móvel para viajantes. Combina três coisas que hoje vivem em aplicações separadas:

1. **Planeamento** — itinerários organizados por dias, com locais, horários, transportes, alojamentos, checklists e orçamento.
2. **Registo** — despesas, fotografias e diário durante a viagem, com custo real por dia/pessoa/categoria.
3. **Comunidade** — descobrir viagens reais feitas por outras pessoas, avaliá-las e **copiá-las** como ponto de partida para a própria viagem.

A proposta de valor diferenciadora é a **cópia de itinerários reais com custos reais**: em vez de planear do zero ou confiar em blogs desatualizados, o utilizador parte de uma viagem que alguém realmente fez, com despesas documentadas, e adapta-a ao seu orçamento e datas.

## Utilizadores-alvo e personas

### Persona 1 — Sofia, 29, "a planeadora"
Viaja 2–3 vezes por ano com o companheiro. Gosta de planear tudo ao detalhe: passa semanas a compilar notas do Instagram, blogs e folhas de cálculo. Frustração: a informação está espalhada e os custos que encontra online raramente batem certo.
**O que procura**: itinerários reais com custos verificados, que possa copiar e ajustar; controlo de despesas durante a viagem.

### Persona 2 — Miguel, 24, "o mochileiro"
Viaja com orçamento apertado, muitas vezes sozinho. Decide em cima da hora. Frustração: difícil perceber quanto custa realmente uma semana em determinado destino no seu estilo (hostel, comida de rua).
**O que procura**: pesquisa por orçamento e estilo económico; custo por dia/pessoa; dicas de outros mochileiros.

### Persona 3 — Rita, 38, "a documentalista"
Viaja em família e adora registar: fotografias, diário, locais. Partilha com amigos e gosta de reconhecimento. Frustração: as redes genéricas dispersam o conteúdo de viagem; não existe um "portefólio de viagens".
**O que procura**: perfil com estatísticas (países, viagens), diário com fotografias, feedback da comunidade (gostos, comentários, avaliações), controlo de privacidade.

### Persona 4 — João, 45, "o consumidor de inspiração"
Raramente publica; usa a app para descobrir. Frustração: resultados de pesquisa genéricos que não refletem o seu contexto (família, acessibilidade, época do ano).
**O que procura**: pesquisa com filtros ricos (família, duração, época, avaliação), favoritos e coleções.

## Principais jornadas

### J1 — Planear a partir de uma cópia (jornada central)
Explorar → filtrar por destino/orçamento/duração → abrir detalhe da viagem → ver itinerário dia a dia, mapa e custos reais → **copiar** → a cópia fica em rascunho → ajustar datas, viajantes, atividades → publicar ou manter privada.

### J2 — Criar uma viagem de raiz
Criar viagem → título, destino(s), datas, tipo, orçamento, moeda, visibilidade → adicionar dias → adicionar atividades/locais por dia (com pesquisa no mapa ou ponto personalizado) → reordenar por drag-and-drop → checklist → guardar como rascunho ou planeada.

### J3 — Viver a viagem
Viagem passa a "em curso" → registar despesas no momento (valor, categoria, comprovativo) → tirar/associar fotografias a dias e locais → escrever diário → ver resumo de gastos vs. orçamento → concluir a viagem → decidir publicar.

### J4 — Participar na comunidade
Feed com viagens de quem sigo → gostar, comentar, guardar nos favoritos → avaliar viagens concluídas → seguir novos perfis a partir do feed de descoberta → receber notificações.

### J5 — Gerir identidade e privacidade
Editar perfil (foto, bio, país, idiomas, interesses) → tornar perfil privado → aprovar seguidores → bloquear/denunciar → exportar ou eliminar conta.

## Funcionalidades do MVP

1. Registo/login por email (verificação incluída), login Google e Apple, recuperação de palavra-passe
2. Perfil (foto, bio, país, idiomas, interesses, estatísticas), público/privado
3. Criar, editar e publicar viagem (metadados completos, visibilidade, estado)
4. Itinerário por dias com atividades tipificadas (atividade, refeição, transporte, alojamento, nota), horas opcionais, reordenação drag-and-drop, checklist
5. Mapa interativo com pontos do itinerário, pesquisa de POIs, ponto personalizado, rota diária, abertura em app externa de navegação, clustering
6. Upload de fotografias (câmara/galeria), compressão e remoção de EXIF, associação a dia/local, legendas, diário simples
7. Despesas por categoria com moeda, comprovativo, totais (por pessoa/dia/categoria), planeado vs. real, conversão com data da taxa
8. Feed de seguidos + descoberta, página de detalhe da viagem
9. Seguir/deixar de seguir (com aprovação em perfis privados)
10. Gostos, comentários, favoritos e avaliações (1–5, uma por utilizador, com classificação ponderada)
11. Copiar itinerário público (rascunho, atribuição ao original, opt-out do autor)
12. Pesquisa por destino, orçamento, duração, tipo, avaliação + ordenações
13. Privacidade básica, bloqueio, denúncia, eliminação e exportação de conta (RGPD)
14. pt-PT e en, modo claro/escuro, estados vazio/carregamento/erro/offline

## Pós-MVP

- Colaboração: convites, papéis (proprietário/editor/participante), edição partilhada, votações
- Divisão de despesas entre participantes
- Notificações push (no MVP: notificações in-app)
- Recomendações personalizadas por interesses e orçamento
- Exportação para PDF e calendário; partilha por link com pré-visualização web
- Modo offline completo (no MVP: cache de leitura das viagens guardadas)
- Vídeos (no MVP: apenas fotografias — decisão documentada em [06-riscos-decisoes.md](06-riscos-decisoes.md))
- Alertas de atualização de itinerários guardados; métricas para autores (dashboard)
- Badges/conquistas; etiquetas avançadas (pet friendly, acessível) como filtros verificados
- Moderação assistida (fila de revisão, deteção automática)

## Métricas de sucesso (indicativas)

- Ativação: % de novos utilizadores que criam ou copiam uma viagem na primeira semana
- Retenção D30 de utilizadores com viagem "em curso"
- Rácio cópias/visualizações nas viagens públicas
- % de viagens publicadas com despesas reais registadas (alimenta o filtro "custos verificados")
