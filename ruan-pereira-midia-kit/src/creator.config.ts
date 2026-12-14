const instagram = 'https://www.instagram.com/'
const handle = 'ruanpereiraof'
const photo = (id: string, caption: string, alt: string, code: string) => ({
  caption, alt, src: './fotos/insta-' + id + '.webp', thumb: './fotos/insta-' + id + '-p.webp',
  link: instagram + 'p/' + code + '/',
})
const video = (id: string, title: string, category: string, code: string) => ({
  src: './videos/' + id + '.mp4', thumb: './videos/' + id + '.webp', title, category,
  link: instagram + 'reel/' + code + '/',
})
const brand = (id: string, name: string) => ({ name, src: './marcas/' + id + '.webp' })
const campaign = (id: string, caption: string, alt: string) => ({
  caption, alt, src: './fotos/' + id + '.webp', thumb: './fotos/' + id + '.webp', link: '',
})
export const creator = {
  name: 'Ruan Pereira', initials: 'RP', role: 'Criador de conteúdo digital', handle: '@' + handle,
  location: 'Sousa, PB', edition: 'Agosto de 2025',
  topics: ['Humor', 'Rotina', 'Lifestyle'],
  bio: [
    'De Sousa, na Paraíba, Ruan Pereira transforma as histórias do dia a dia em vídeos de humor. Uma receita na cozinha, uma viagem ou uma conversa em família já rendem um novo episódio.',
    'Quem acompanha o Titiu conhece bem a combinação de carisma, improviso e uma boa dose de sinceridade. É assim que as marcas também entram na história.',
  ],
  cover: { src: './fotos/ruan-pereira.webp', mobile: './fotos/ruan-mobile.webp', alt: 'Ruan Pereira sorrindo ao sol sob um céu azul' },
  portrait: { src: './fotos/sorriso.webp', alt: 'Selfie de Ruan no carro' },
  contact: {
    phone: '(11) 94974-0185', whatsapp: 'https://wa.me/5511949740185', email: 'publi.ruanpereira@gmail.com',
    instagram: instagram + handle + '/', tiktok: 'https://www.tiktok.com/@' + handle,
  },
  networks: [
    { name: 'Instagram', followers: 2.5, detail: 'Seguidores', metrics: [
      { label: 'Alcance médio por story', amount: 500, unit: 'K' },
      { label: 'Impressões', amount: 41, unit: 'M' },
      { label: 'Engajamento', amount: 6.69, unit: '%', plus: true },
      { label: 'Curtidas por post, em média', amount: 167, unit: 'K', plus: true },
    ] },
    { name: 'TikTok', followers: 4.8, detail: 'Seguidores', metrics: [
      { label: 'Média de views nos últimos 10 vídeos', amount: 539, unit: 'K' },
      { label: 'Curtidas por post, em média', amount: 187, unit: 'K', plus: true },
    ] },
    { name: 'YouTube', followers: 2.4, detail: 'Inscritos', metrics: [] },
  ],
  attribution: 'Taxa de engajamento do Instagram segundo o Ninja Analytics.',
  audience: { genders: [{ label: 'Feminino', amount: 73 }, { label: 'Masculino', amount: 27 }],
    cities: ['São Paulo', 'Fortaleza', 'Rio de Janeiro'] },
  videos: [
    video('shein', 'Ela é sincera', 'SHEIN', 'Dgk7RfrAHFz'),
    video('sorvete', 'Sorvete de pudim', 'Receita em família', 'DePvqY2gZ4n'),
    video('burger-king', 'Combo King Jr.', 'Burger King', 'DKdDtDcJrhk'),
    video('shopping', 'Só uma olhadinha', 'Shopping China', 'DgYDbJOgkbw'),
    video('mentalistinha', 'A mentalistinha', 'Humor', 'DfK0ENkBJYW'),
    video('snaptube', 'Mais uma vez?', 'Snaptube', 'DdT_FAZRWHA'),
  ],
  photos: [
    photo('031', 'Fim de tarde', 'Ruan de óculos escuros à beira da água no fim de tarde', 'DS3W7g7Eex4'),
    photo('002', 'A casa nova', 'Ruan e a pequena Helena em frente à casa rosa', 'CyT_s63u_gh'),
    photo('010', 'Machu Picchu', 'Ruan com um poncho no sítio histórico de Machu Picchu', 'DfNymf6mc6U'),
    photo('051', 'Meu Nordeste', 'Ruan e uma prancha na praia', 'DUT7wNKEj30'),
    photo('048', 'Titiu e Helena', 'Ruan e Helena abraçados na festa de aniversário', 'DVM7YhdkU6s'),
    photo('028', 'Pelas ruas do Peru', 'Ruan passeando pelo Peru ao pôr do sol', 'DZVQZG2kdlQ'),
    photo('029', 'São Paulo', 'Ruan olhando para cima à noite em São Paulo', 'DW2o1vEjEzi'),
  ],
  projects: [
    campaign('indrive', 'inDrive', 'Cena da campanha de Ruan para inDrive'),
    campaign('shein', 'SHEIN', 'Ruan na porta de casa em uma ação para a SHEIN'),
    campaign('burger-king', 'Burger King', 'Ruan sorrindo com uma embalagem do Burger King'),
  ],
  brands: [
    brand('boticario', 'O Boticário'), brand('indrive', 'inDrive'), brand('shein', 'SHEIN'),
    brand('ifood', 'iFood'), brand('burger-king', 'Burger King'), brand('comfort', 'Comfort'),
    brand('americanas', 'americanas'), brand('meliuz', 'Méliuz'), brand('emma', 'Emma'),
    brand('unilever', 'Unilever'), brand('neatsvor', 'Neatsvor'), brand('oitube', 'OiTube'),
  ],
  services: [
    ['Recebidos', 'Da abertura do pacote às primeiras impressões, o produto aparece na rotina do Ruan.'],
    ['Review', 'Uma avaliação bem-humorada que mostra os detalhes do produto em uso.'],
    ['Vídeos', 'Roteiro e produção de cenas originais para a marca, com o humor que o público já conhece.'],
    ['Divulgação', 'Apresentação de lançamentos, ações ou ofertas com uma chamada clara para o público.'],
    ['Testes', 'Demonstrações em situações do dia a dia, com as reações de quem experimenta o produto.'],
  ],
  theme: { ink: '#100938', blue: '#1334ed', sky: '#1098ec', orange: '#ff5729', paper: '#f8f8f6',
    display: '"Archivo Black", sans-serif', text: 'Montserrat, sans-serif', narrow: '"Barlow Condensed", sans-serif' },
  seo: {
    url: 'https://83carlos.github.io/agencianebul-privado/ruan-pereira/', image: './compartilhar.jpg',
    description: 'Conheça Ruan Pereira, criador de conteúdo de Sousa, PB. Veja vídeos de humor, rotina e lifestyle, dados de audiência, parcerias e contato comercial.',
  },
  credit: 'Agência Nebul',
}
