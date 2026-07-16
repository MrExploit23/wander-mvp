import type {
  MockCollection,
  MockNotification,
  MockTrip,
  MockUser,
} from './types';

const img = (seed: string, w = 900, h = 650) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const currentUserId = 'u-andre';

export const users: MockUser[] = [
  {
    id: 'u-andre',
    username: 'andre.viaja',
    name: 'André Martins',
    avatar: img('face-andre', 200, 200),
    country: 'PT',
    bio: 'A colecionar carimbos no passaporte. Lisboa como base de partida. ✈️',
    followers: 182,
    following: 96,
    tripsCount: 4,
    countriesCount: 14,
    interests: ['Gastronomia', 'Fotografia', 'Cidades', 'Natureza'],
  },
  {
    id: 'u-sofia',
    username: 'sofiaplaneia',
    name: 'Sofia Correia',
    avatar: img('face-sofia', 200, 200),
    country: 'PT',
    bio: 'Planeio tudo ao minuto — e depois deixo-me perder. Itinerários com custos reais.',
    followers: 2340,
    following: 310,
    tripsCount: 12,
    countriesCount: 27,
    interests: ['Cultura', 'Museus', 'Romântica', 'Gastronomia'],
    isFollowedByMe: true,
  },
  {
    id: 'u-miguel',
    username: 'miguel.mochila',
    name: 'Miguel Furtado',
    avatar: img('face-miguel', 200, 200),
    country: 'PT',
    bio: 'Mochila às costas, orçamento apertado, histórias grandes. 40 países e a contar.',
    followers: 5120,
    following: 87,
    tripsCount: 23,
    countriesCount: 41,
    interests: ['Aventura', 'Económico', 'Trilhos', 'Comida de rua'],
    isFollowedByMe: true,
  },
  {
    id: 'u-rita',
    username: 'rita.em.familia',
    name: 'Rita Almeida',
    avatar: img('face-rita', 200, 200),
    country: 'PT',
    bio: 'Viagens em família com dois miúdos — prova de que é possível. 👨‍👩‍👧‍👦',
    followers: 890,
    following: 254,
    tripsCount: 8,
    countriesCount: 12,
    interests: ['Família', 'Praia', 'Parques', 'Natureza'],
    isFollowedByMe: true,
  },
  {
    id: 'u-joao',
    username: 'joao.descobre',
    name: 'João Pires',
    avatar: img('face-joao', 200, 200),
    country: 'PT',
    bio: 'Perfil privado.',
    followers: 45,
    following: 120,
    tripsCount: 2,
    countriesCount: 6,
    interests: ['Acessibilidade', 'Comboios', 'História'],
    isPrivate: true,
  },
];

export const trips: MockTrip[] = [
  {
    id: 't-tailandia',
    authorId: 'u-miguel',
    title: 'Tailândia com 1000 € — 10 dias entre Banguecoque e Chiang Mai',
    cover: img('thai-temple'),
    destination: 'Banguecoque · Chiang Mai',
    countryFlag: '🇹🇭',
    startDate: '2026-02-03',
    endDate: '2026-02-12',
    travelers: 1,
    types: ['Aventura', 'Económica', 'Cultura'],
    style: 'budget',
    currency: 'EUR',
    budgetMinor: 100_000,
    spentMinor: 94_350,
    rating: 4.8,
    ratingCount: 63,
    likes: 412,
    commentsCount: 4,
    copies: 89,
    status: 'completed',
    visibility: 'public',
    costVerified: true,
    description:
      'Dez dias na Tailândia sem passar dos 1000 €, com voos incluídos. Hostels limpos, comida de rua incrível e um trekking de dois dias perto de Chiang Mai. Todos os custos registados ao cêntimo.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-02-03',
        title: 'Chegada a Banguecoque',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Banguecoque', time: '06:40', costMinor: 38_900, note: 'Escala em Doha' },
          { id: 'i2', kind: 'accommodation', title: 'Check-in — hostel em Banglamphu', time: '15:00', costMinor: 1_200, place: 'Banglamphu' },
          { id: 'i3', kind: 'food', title: 'Pad thai no mercado nocturno', time: '19:30', costMinor: 250, place: 'Khao San' },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2026-02-04',
        title: 'Templos e rio',
        items: [
          { id: 'i4', kind: 'activity', title: 'Grande Palácio e Wat Phra Kaew', time: '08:30', costMinor: 1_350, place: 'Phra Nakhon', note: 'Ir cedo para evitar filas; vestir calças compridas' },
          { id: 'i5', kind: 'activity', title: 'Wat Pho — Buda reclinado', time: '11:30', costMinor: 550 },
          { id: 'i6', kind: 'transport', title: 'Barco no Chao Phraya até Wat Arun', time: '14:00', costMinor: 120 },
          { id: 'i7', kind: 'food', title: 'Jantar em Chinatown', time: '20:00', costMinor: 600, place: 'Yaowarat' },
        ],
      },
      {
        id: 'd3',
        index: 3,
        date: '2026-02-05',
        title: 'Mercados flutuantes',
        items: [
          { id: 'i8', kind: 'activity', title: 'Mercado flutuante de Damnoen Saduak', time: '07:00', costMinor: 2_800, note: 'Tour partilhado com recolha no hostel' },
          { id: 'i9', kind: 'activity', title: 'Mercado do comboio de Maeklong', time: '11:00' },
          { id: 'i10', kind: 'note', title: 'Tarde livre — massagem tailandesa (250 THB/h)' },
        ],
      },
      {
        id: 'd4',
        index: 4,
        date: '2026-02-06',
        title: 'Comboio nocturno para Chiang Mai',
        items: [
          { id: 'i11', kind: 'activity', title: 'Parque Lumphini e café', time: '10:00', costMinor: 400 },
          { id: 'i12', kind: 'transport', title: 'Comboio nocturno BKK → Chiang Mai (2.ª classe, cama)', time: '18:10', costMinor: 2_450, note: 'Reservar com 2 semanas de antecedência' },
        ],
      },
      {
        id: 'd5',
        index: 5,
        date: '2026-02-07',
        title: 'Cidade velha de Chiang Mai',
        items: [
          { id: 'i13', kind: 'accommodation', title: 'Guesthouse junto ao Portão Tha Phae', time: '09:00', costMinor: 900 },
          { id: 'i14', kind: 'activity', title: 'Wat Chedi Luang e Wat Phra Singh', time: '15:00', costMinor: 300 },
          { id: 'i15', kind: 'food', title: 'Khao soi no mercado', time: '19:00', costMinor: 180, note: 'O melhor caril de sempre — banca da esquina norte' },
        ],
      },
      {
        id: 'd6',
        index: 6,
        date: '2026-02-08',
        title: 'Trekking — dia 1',
        items: [
          { id: 'i16', kind: 'activity', title: 'Trekking de 2 dias com estadia em aldeia Karen', time: '08:00', costMinor: 8_500, note: 'Inclui refeições e guia local' },
        ],
      },
      {
        id: 'd7',
        index: 7,
        date: '2026-02-09',
        title: 'Trekking — dia 2 e regresso',
        items: [
          { id: 'i17', kind: 'activity', title: 'Cascata e regresso a Chiang Mai', time: '09:00' },
          { id: 'i18', kind: 'food', title: 'Jantar de despedida no night bazaar', time: '20:00', costMinor: 450 },
        ],
      },
    ],
    photos: [img('thai-1'), img('thai-2'), img('thai-3'), img('thai-4'), img('thai-5'), img('thai-6')],
    journal: [
      { dayIndex: 2, text: 'O calor às 8 da manhã já era brutal, mas o Grande Palácio vale cada gota de suor. Dica: levar garrafa de água e chegar antes dos autocarros de turistas.' },
      { dayIndex: 6, text: 'Dormir na aldeia Karen foi o ponto alto da viagem. Sem rede, sem pressa. O jantar à volta da fogueira com a família anfitriã não tem preço — e custou 3 €.' },
    ],
    expenseBreakdown: [
      { key: 'flights', label: 'Voos', icon: 'airplane', amountMinor: 38_900 },
      { key: 'accommodation', label: 'Alojamento', icon: 'bed', amountMinor: 12_600 },
      { key: 'food', label: 'Alimentação', icon: 'restaurant', amountMinor: 14_250 },
      { key: 'activities', label: 'Atividades', icon: 'ticket', amountMinor: 16_800 },
      { key: 'transport', label: 'Transportes', icon: 'bus', amountMinor: 7_300 },
      { key: 'other', label: 'Outros', icon: 'pricetag', amountMinor: 4_500 },
    ],
    comments: [
      { id: 'c1', authorId: 'u-sofia', body: 'Copiei este itinerário para a nossa viagem de março — o detalhe dos custos é ouro. Obrigada!', ago: 'há 2 dias' },
      { id: 'c2', authorId: 'u-rita', body: 'O comboio nocturno é seguro para ir com crianças?', ago: 'há 5 dias' },
      { id: 'c3', authorId: 'u-miguel', body: '@rita.em.familia Sim! Há famílias tailandesas a viajar sempre. Reserva a carruagem de 2.ª com AC.', ago: 'há 5 dias' },
      { id: 'c4', authorId: 'u-andre', body: 'Aquele khao soi da banca do mercado… confirmo tudo. 🍜', ago: 'há 1 semana' },
    ],
    pins: [
      { x: 0.32, y: 0.28, label: 'Grande Palácio' },
      { x: 0.38, y: 0.42, label: 'Wat Pho' },
      { x: 0.27, y: 0.5, label: 'Wat Arun' },
      { x: 0.62, y: 0.35, label: 'Chinatown' },
      { x: 0.55, y: 0.68, label: 'Hostel' },
    ],
    checklist: [
      { text: 'Visto eletrónico (e-visa)', done: true },
      { text: 'Seguro de viagem', done: true },
      { text: 'Repelente de mosquitos', done: true },
      { text: 'Levantar THB no aeroporto', done: false },
    ],
  },
  {
    id: 't-toscana',
    authorId: 'u-sofia',
    title: 'Roadtrip pela Toscana — vinhas, pieve e pôr-do-sol',
    cover: img('tuscany-hills'),
    destination: 'Florença · Siena · Val d’Orcia',
    countryFlag: '🇮🇹',
    startDate: '2026-05-14',
    endDate: '2026-05-21',
    travelers: 2,
    types: ['Romântica', 'Cultura', 'Gastronomia'],
    style: 'mid',
    currency: 'EUR',
    budgetMinor: 220_000,
    spentMinor: 236_540,
    rating: 4.6,
    ratingCount: 28,
    likes: 245,
    commentsCount: 2,
    copies: 34,
    status: 'completed',
    visibility: 'public',
    costVerified: true,
    description:
      'Oito dias de carro alugado entre Florença e o Val d’Orcia. Agriturismos com vista para as vinhas, jantares longos e muitas paragens não planeadas. Passámos 7% do orçamento — culpa do vinho.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-05-14',
        title: 'Florença',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Porto → Florença + levantamento do carro', time: '09:15', costMinor: 31_000 },
          { id: 'i2', kind: 'accommodation', title: 'Hotel no Oltrarno', time: '15:00', costMinor: 14_500 },
          { id: 'i3', kind: 'activity', title: 'Piazzale Michelangelo ao pôr-do-sol', time: '19:30', note: 'Levar garrafa de vinho e sentar nas escadas' },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2026-05-15',
        title: 'Uffizi e Duomo',
        items: [
          { id: 'i4', kind: 'activity', title: 'Galeria Uffizi', time: '09:00', costMinor: 5_200, note: 'Bilhetes com marcação — comprar 1 mês antes' },
          { id: 'i5', kind: 'food', title: 'Panini na All’Antico Vinaio', time: '13:00', costMinor: 1_400, note: 'Fila anda rápido' },
          { id: 'i6', kind: 'activity', title: 'Subida à cúpula do Duomo', time: '16:00', costMinor: 6_000 },
        ],
      },
      {
        id: 'd3',
        index: 3,
        date: '2026-05-16',
        title: 'Siena',
        items: [
          { id: 'i7', kind: 'transport', title: 'Carro Florença → Siena (via Chianti)', time: '10:00', note: 'Parar em Greve in Chianti para provas' },
          { id: 'i8', kind: 'activity', title: 'Piazza del Campo e catedral', time: '15:00', costMinor: 1_600 },
          { id: 'i9', kind: 'accommodation', title: 'Agriturismo com vinha', time: '18:00', costMinor: 22_000, note: '2 noites' },
        ],
      },
    ],
    photos: [img('tusc-1'), img('tusc-2'), img('tusc-3'), img('tusc-4')],
    expenseBreakdown: [
      { key: 'flights', label: 'Voos + carro', icon: 'airplane', amountMinor: 74_000 },
      { key: 'accommodation', label: 'Alojamento', icon: 'bed', amountMinor: 82_500 },
      { key: 'food', label: 'Alimentação', icon: 'restaurant', amountMinor: 48_540 },
      { key: 'activities', label: 'Atividades', icon: 'ticket', amountMinor: 21_000 },
      { key: 'other', label: 'Outros', icon: 'pricetag', amountMinor: 10_500 },
    ],
    comments: [
      { id: 'c1', authorId: 'u-andre', body: 'Que fotografias! O agriturismo aceita reservas diretas?', ago: 'há 3 dias' },
      { id: 'c2', authorId: 'u-sofia', body: '@andre.viaja Aceita — link nas notas do dia 3. Diz que vais da minha parte 😄', ago: 'há 3 dias' },
    ],
    pins: [
      { x: 0.25, y: 0.2, label: 'Florença' },
      { x: 0.4, y: 0.5, label: 'Siena' },
      { x: 0.6, y: 0.75, label: 'Val d’Orcia' },
    ],
  },
  {
    id: 't-acores',
    authorId: 'u-rita',
    title: 'São Miguel em família — 6 dias entre lagoas e piscinas naturais',
    cover: img('azores-lake'),
    destination: 'São Miguel, Açores',
    countryFlag: '🇵🇹',
    startDate: '2026-07-06',
    endDate: '2026-07-11',
    travelers: 4,
    types: ['Família', 'Natureza', 'Praia'],
    style: 'mid',
    currency: 'EUR',
    budgetMinor: 180_000,
    spentMinor: 164_020,
    rating: 4.9,
    ratingCount: 41,
    likes: 388,
    commentsCount: 0,
    copies: 52,
    status: 'completed',
    visibility: 'public',
    costVerified: true,
    description:
      'Sete Cidades, Furnas e muitas piscinas naturais — com dois miúdos de 6 e 9 anos e sem stress. Tudo testado e aprovado pela família, com os custos reais de 4 pessoas.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-07-06',
        title: 'Chegada e Ponta Delgada',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Ponta Delgada + carro', time: '08:00', costMinor: 52_000 },
          { id: 'i2', kind: 'accommodation', title: 'Casa com quintal perto de Ponta Delgada', time: '14:00', costMinor: 66_000, note: '5 noites' },
          { id: 'i3', kind: 'activity', title: 'Passeio pela marginal + gelado', time: '17:30', costMinor: 1_200 },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2026-07-07',
        title: 'Sete Cidades',
        items: [
          { id: 'i4', kind: 'activity', title: 'Miradouro da Vista do Rei', time: '09:30', note: 'Ir cedo — a névoa sobe a partir do meio-dia' },
          { id: 'i5', kind: 'activity', title: 'Aluguer de canoas na lagoa', time: '11:30', costMinor: 3_000 },
          { id: 'i6', kind: 'food', title: 'Piquenique junto à lagoa', time: '13:00', costMinor: 1_500 },
        ],
      },
      {
        id: 'd3',
        index: 3,
        date: '2026-07-08',
        title: 'Furnas',
        items: [
          { id: 'i7', kind: 'activity', title: 'Cozido das Furnas — ver a saída da panela', time: '11:30', costMinor: 6_400, note: 'Reservar no restaurante na véspera' },
          { id: 'i8', kind: 'activity', title: 'Banho na Poça da Dona Beija', time: '16:00', costMinor: 2_400 },
        ],
      },
    ],
    photos: [img('azores-1'), img('azores-2'), img('azores-3'), img('azores-4'), img('azores-5')],
    expenseBreakdown: [
      { key: 'flights', label: 'Voos + carro', icon: 'airplane', amountMinor: 52_000 },
      { key: 'accommodation', label: 'Alojamento', icon: 'bed', amountMinor: 66_000 },
      { key: 'food', label: 'Alimentação', icon: 'restaurant', amountMinor: 28_020 },
      { key: 'activities', label: 'Atividades', icon: 'ticket', amountMinor: 14_800 },
      { key: 'other', label: 'Outros', icon: 'pricetag', amountMinor: 3_200 },
    ],
    comments: [],
    pins: [
      { x: 0.18, y: 0.35, label: 'Sete Cidades' },
      { x: 0.5, y: 0.55, label: 'Ponta Delgada' },
      { x: 0.78, y: 0.3, label: 'Furnas' },
    ],
  },
  {
    id: 't-japao',
    authorId: 'u-sofia',
    title: 'Japão essencial — Tóquio e Quioto em 12 dias',
    cover: img('japan-kyoto'),
    destination: 'Tóquio · Quioto · Nara',
    countryFlag: '🇯🇵',
    startDate: '2026-11-02',
    endDate: '2026-11-13',
    travelers: 2,
    types: ['Cultura', 'Gastronomia', 'Cidades'],
    style: 'mid',
    currency: 'EUR',
    budgetMinor: 420_000,
    spentMinor: 0,
    rating: 0,
    ratingCount: 0,
    likes: 58,
    commentsCount: 0,
    copies: 7,
    status: 'planned',
    visibility: 'public',
    costVerified: false,
    description:
      'O plano para novembro: outono em Quioto, izakayas em Tóquio e um dia com os veados de Nara. Orçamento a confirmar quando comprarmos os voos — publico os custos reais no regresso.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-11-02',
        title: 'Chegada a Tóquio',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Tóquio Haneda', time: '11:00' },
          { id: 'i2', kind: 'accommodation', title: 'Hotel em Shinjuku', time: '17:00' },
          { id: 'i3', kind: 'note', title: 'Levantar o JR Pass e cartão Suica no aeroporto' },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2026-11-03',
        title: 'Shibuya e Harajuku',
        items: [
          { id: 'i4', kind: 'activity', title: 'Cruzamento de Shibuya + Hachiko', time: '10:00' },
          { id: 'i5', kind: 'activity', title: 'Santuário Meiji', time: '12:00' },
          { id: 'i6', kind: 'food', title: 'Ramen em Ichiran', time: '19:30' },
        ],
      },
    ],
    photos: [img('japan-1'), img('japan-2')],
    expenseBreakdown: [],
    comments: [],
    pins: [
      { x: 0.7, y: 0.3, label: 'Tóquio' },
      { x: 0.35, y: 0.6, label: 'Quioto' },
      { x: 0.42, y: 0.72, label: 'Nara' },
    ],
    checklist: [
      { text: 'Comprar voos', done: false },
      { text: 'JR Pass', done: false },
      { text: 'Reservar hotel Shinjuku', done: true },
    ],
  },
  {
    id: 't-marrocos',
    authorId: 'u-miguel',
    title: 'Marraquexe e uma noite no deserto de Agafay',
    cover: img('morocco-desert'),
    destination: 'Marraquexe · Agafay',
    countryFlag: '🇲🇦',
    startDate: '2026-04-10',
    endDate: '2026-04-14',
    travelers: 2,
    types: ['Aventura', 'Cultura', 'Económica'],
    style: 'budget',
    currency: 'EUR',
    budgetMinor: 60_000,
    spentMinor: 57_210,
    rating: 4.4,
    ratingCount: 19,
    likes: 176,
    commentsCount: 0,
    copies: 21,
    status: 'completed',
    visibility: 'public',
    costVerified: true,
    description:
      'Escapadinha de 5 dias: souks, um riad escondido na medina e uma noite em tenda no deserto de Agafay a ver as estrelas. Menos de 300 € por pessoa, voos incluídos.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-04-10',
        title: 'Medina de Marraquexe',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Marraquexe', time: '07:20', costMinor: 12_400 },
          { id: 'i2', kind: 'accommodation', title: 'Riad na medina', time: '13:00', costMinor: 9_000, note: '3 noites' },
          { id: 'i3', kind: 'activity', title: 'Jemaa el-Fna ao entardecer', time: '18:00', note: 'Cuidado com os "guias" espontâneos' },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2026-04-11',
        title: 'Jardins e souks',
        items: [
          { id: 'i4', kind: 'activity', title: 'Jardim Majorelle', time: '09:00', costMinor: 3_100, note: 'Bilhetes online na véspera' },
          { id: 'i5', kind: 'activity', title: 'Souks — regatear é obrigatório', time: '15:00' },
          { id: 'i6', kind: 'food', title: 'Tagine no terraço com vista', time: '20:00', costMinor: 1_800 },
        ],
      },
      {
        id: 'd3',
        index: 3,
        date: '2026-04-12',
        title: 'Deserto de Agafay',
        items: [
          { id: 'i7', kind: 'transport', title: 'Transfer para Agafay', time: '15:00' },
          { id: 'i8', kind: 'accommodation', title: 'Noite em tenda no deserto (jantar + camelos)', time: '17:00', costMinor: 14_000 },
        ],
      },
    ],
    photos: [img('morocco-1'), img('morocco-2'), img('morocco-3')],
    expenseBreakdown: [
      { key: 'flights', label: 'Voos', icon: 'airplane', amountMinor: 24_800 },
      { key: 'accommodation', label: 'Alojamento', icon: 'bed', amountMinor: 23_000 },
      { key: 'food', label: 'Alimentação', icon: 'restaurant', amountMinor: 5_610 },
      { key: 'activities', label: 'Atividades', icon: 'ticket', amountMinor: 3_100 },
      { key: 'other', label: 'Outros', icon: 'pricetag', amountMinor: 700 },
    ],
    comments: [],
    pins: [
      { x: 0.45, y: 0.3, label: 'Medina' },
      { x: 0.3, y: 0.75, label: 'Agafay' },
    ],
  },
  {
    id: 't-paris',
    authorId: 'u-andre',
    title: 'Paris em outubro',
    cover: img('paris-autumn'),
    destination: 'Paris',
    countryFlag: '🇫🇷',
    startDate: '2026-10-09',
    endDate: '2026-10-12',
    travelers: 2,
    types: ['Cidades', 'Romântica'],
    style: 'mid',
    currency: 'EUR',
    budgetMinor: 90_000,
    spentMinor: 0,
    rating: 0,
    ratingCount: 0,
    likes: 0,
    commentsCount: 0,
    copies: 0,
    status: 'draft',
    visibility: 'private',
    costVerified: false,
    description: 'Fim de semana prolongado. Ainda em rascunho — falta fechar o alojamento.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2026-10-09',
        title: 'Chegada',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Paris Orly', time: '09:35' },
          { id: 'i2', kind: 'note', title: 'Comparar hotéis no Marais vs. Montmartre' },
        ],
      },
    ],
    photos: [],
    expenseBreakdown: [],
    comments: [],
    pins: [{ x: 0.5, y: 0.4, label: 'Paris' }],
    checklist: [
      { text: 'Reservar alojamento', done: false },
      { text: 'Bilhetes Museu d’Orsay', done: false },
    ],
  },
  {
    id: 't-tailandia-copia',
    authorId: 'u-andre',
    title: 'Tailândia a dois — versão de março',
    cover: img('thai-beach'),
    destination: 'Banguecoque · Chiang Mai · Krabi',
    countryFlag: '🇹🇭',
    startDate: '2027-03-05',
    endDate: '2027-03-16',
    travelers: 2,
    types: ['Aventura', 'Praia', 'Cultura'],
    style: 'budget',
    currency: 'EUR',
    budgetMinor: 260_000,
    spentMinor: 0,
    rating: 0,
    ratingCount: 0,
    likes: 0,
    commentsCount: 0,
    copies: 0,
    status: 'planned',
    visibility: 'private',
    costVerified: false,
    description:
      'Baseada no itinerário do Miguel, adaptada para duas pessoas com 3 dias extra de praia em Krabi no final.',
    days: [
      {
        id: 'd1',
        index: 1,
        date: '2027-03-05',
        title: 'Chegada a Banguecoque',
        items: [
          { id: 'i1', kind: 'transport', title: 'Voo Lisboa → Banguecoque', time: '06:40' },
          { id: 'i2', kind: 'accommodation', title: 'Guesthouse em Banglamphu', time: '15:00' },
        ],
      },
      {
        id: 'd2',
        index: 2,
        date: '2027-03-06',
        title: 'Templos e rio',
        items: [
          { id: 'i3', kind: 'activity', title: 'Grande Palácio e Wat Phra Kaew', time: '08:30' },
          { id: 'i4', kind: 'activity', title: 'Wat Pho e Wat Arun', time: '11:30' },
        ],
      },
    ],
    photos: [],
    expenseBreakdown: [],
    comments: [],
    pins: [
      { x: 0.32, y: 0.28, label: 'Grande Palácio' },
      { x: 0.38, y: 0.42, label: 'Wat Pho' },
    ],
    copiedFrom: { tripId: 't-tailandia', title: 'Tailândia com 1000 €', author: 'miguel.mochila' },
    checklist: [
      { text: 'Visto eletrónico (e-visa)', done: false },
      { text: 'Seguro de viagem', done: false },
    ],
  },
];

export const notifications: MockNotification[] = [
  { id: 'n1', actorId: 'u-sofia', type: 'copy', tripTitle: 'Tailândia com 1000 €', ago: 'há 2 h', unread: true },
  { id: 'n2', actorId: 'u-rita', type: 'like', tripTitle: 'Paris em outubro', ago: 'há 5 h', unread: true },
  { id: 'n3', actorId: 'u-miguel', type: 'follow', ago: 'ontem' },
  { id: 'n4', actorId: 'u-sofia', type: 'rating', tripTitle: 'Marraquexe e Agafay', stars: 5, ago: 'há 2 dias' },
  { id: 'n5', actorId: 'u-rita', type: 'comment', tripTitle: 'Tailândia com 1000 €', ago: 'há 5 dias' },
];

export const collections: MockCollection[] = [
  { id: 'col1', name: 'Lua de mel 2027', tripIds: ['t-toscana', 't-japao'] },
  { id: 'col2', name: 'Fins de semana baratos', tripIds: ['t-marrocos'] },
];

export const favoriteTripIds = ['t-toscana', 't-acores', 't-marrocos'];

export function getUser(id: string): MockUser {
  return users.find((u) => u.id === id) ?? users[0];
}

export function getTrip(id: string): MockTrip | undefined {
  return trips.find((t) => t.id === id);
}

export function getUserByUsername(username: string): MockUser | undefined {
  return users.find((u) => u.username === username);
}

export function tripsByAuthor(authorId: string): MockTrip[] {
  return trips.filter((t) => t.authorId === authorId);
}

/** Viagens públicas de quem sigo — o "feed" do protótipo. */
export function feedTrips(): MockTrip[] {
  const followed = users.filter((u) => u.isFollowedByMe).map((u) => u.id);
  return trips.filter((t) => followed.includes(t.authorId) && t.visibility === 'public');
}

export function exploreTrips(): MockTrip[] {
  return trips.filter((t) => t.visibility === 'public');
}

export function myTrips(): MockTrip[] {
  return tripsByAuthor(currentUserId);
}
