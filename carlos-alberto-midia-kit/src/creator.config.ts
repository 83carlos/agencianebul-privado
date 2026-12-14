const ig = 'https://www.instagram.com/'
const username = 'soucarlosalb'
const profile = ig + username + '/'
function photo(file: string, alt: string, post: string) {
  return { file, src: './midia/' + file + '.webp', thumb: './midia/' + file + '-sm.webp', alt, source: ig + 'p/' + post + '/' }
}
export type Photo = ReturnType<typeof photo>

const photos = {
  profile: photo('perfil', 'Carlos de perfil diante do mar, com a mão no queixo', 'DKsxpQgtYin'),
  stone: photo('pedra', 'Carlos diante de uma parede de pedra, olhando para a esquerda', 'DfNncNvpz0k'),
  coast: photo('litoral', 'Carlos de óculos escuros à beira-mar', 'DS2mECrkZ0p'),
  event: photo('evento', 'Carlos de terno durante um evento à noite', 'DZSnu_-EeLM'),
  night: photo('noite', 'Carlos sentado em uma mureta no jardim à noite', 'DfLap7CifqE'),
  business: photo('metodo', 'Carlos acompanhando uma apresentação no evento Método SER', 'DVrt09PiQRy'),
  interview: photo('entrevista', 'Carlos ao microfone em uma entrevista na Expo Favela Paraíba', 'DB4im2QJJjv'),
  hill: photo('caminho', 'Carlos em uma trilha com vista para o mar', 'Dcrgw1ECeiH'),
  veranda: photo('varanda', 'Carlos na varanda de frente para as montanhas', 'DZ0k_1DiXQv'),
  beach: photo('praia', 'Carlos na areia em Fernando de Noronha', 'Dcrgw1ECeiH'),
  running: photo('corrida', 'Carlos correndo na orla', 'DP9LmRNANtI'),
}

function reel(file: string, code: string, title: string, duration: string, description: string, wide = false) {
  return {
    title, duration, description, wide, source: ig + 'reel/' + code + '/',
    video: './midia/' + file + '.mp4', preview: './midia/' + file + '-preview.mp4',
    poster: './midia/' + file + '-sm.webp', captions: './midia/' + file + '.vtt',
  }
}
export type Reel = ReturnType<typeof reel>

const portfolio = [
  reel('risco', 'DcuFoUYpetv', 'A vista de quem arrisca', '0:20', 'Carlos sobre as pedras de uma enseada em Fernando de Noronha.'),
  reel('cabedelo', 'DKqI1oOtBM2', 'Pôr do sol em Cabedelo', '0:45', 'Produção audiovisual de um casal à beira-mar, em Cabedelo.'),
  reel('energia', 'DfTfN7pNBVl', 'A energia nunca mente', '0:15', 'Momentos da rotina de Carlos com amigos, crianças e animais.'),
  reel('palco', 'Cxks9UWrhZj', 'O medo de arriscar', '0:05', 'Carlos fala ao microfone em um palco.'),
  reel('ilha', 'Dc0GdwaNZBn', 'Eu gosto disso', '0:18', 'Um passeio entre a areia e as formações rochosas da ilha.', true),
  reel('noronha', 'Dc4BC-NJ2XC', 'Noronhando', '0:18', 'Cenas de viagem, mergulho e pôr do sol em Fernando de Noronha.', true),
]

export const creator = {
  name: 'Carlos Alberto',
  initials: 'CA',
  city: 'João Pessoa, PB',
  age: 22,
  years: 9,
  agency: 'Agência Nebul',
  year: 2026,
  occupation: ['Empreendedor', 'Estrategista digital'],
  quote: ['Não é sobre postar.', 'É sobre posicionar.'],
  biography: [
    'À frente da Agência Nebul, trabalho com estratégia de marketing, tecnologia e produção audiovisual. Gosto de entrar na rotina de uma empresa, entender o que ela faz bem e encontrar uma forma de mostrar isso em vídeo.',
    'No meu perfil, compartilho decisões de negócio, ferramentas que testo e o que aprendo criando conteúdo. A inteligência artificial e o desenvolvimento de sites também fazem parte dessa rotina.',
  ],
  subjects: ['Empreendedorismo', 'Tecnologia', 'Marketing digital', 'Inteligência artificial', 'Audiovisual'],
  instagram: { username, url: profile, message: 'https://ig.me/m/' + username },
  cover: [
    { photo: photos.profile, position: 'profile' },
    { photo: photos.stone, position: 'stone' },
    { photo: photos.coast, position: 'coast' },
  ],
  portrait: photos.event,
  portfolio,
  gallery: [photos.veranda, photos.interview, photos.hill, photos.night, photos.business, photos.running, photos.beach],
  contactPhoto: photos.beach,
  metrics: [
    { value: 24623, label: 'Contas alcançadas', period: 'em 30 dias' },
    { value: 22000, label: 'Visualizações nos stories', period: 'em 30 dias' },
    { value: 3000, label: 'Visualizações por Reel', period: 'em média' },
    { value: 2060, label: 'Seguidores', period: 'no Instagram' },
  ],
  audience: {
    gender: [{ label: 'Feminino', percent: 55 }, { label: 'Masculino', percent: 44 }],
    age: '25 a 44 anos',
    cities: ['João Pessoa', 'Cabedelo', 'Campina Grande', 'Patos', 'São Paulo'],
  },
  services: [
    { name: 'Reels publicitários', text: 'Crio vídeos curtos que mostram o produto em uso, com roteiro próprio, narração e edição para o Instagram.' },
    { name: 'Sequências de stories', text: 'Apresento a marca em uma sequência que parte de uma situação do meu dia e termina com um convite para conhecer a solução.' },
    { name: 'Publicações no feed', text: 'Desenvolvo publicações e carrosséis para o meu perfil, com texto e legenda alinhados à campanha.' },
    { name: 'Conteúdo UGC', text: 'Produzo conteúdo em primeira pessoa para os canais da marca, com demonstrações de produtos, ferramentas ou serviços.' },
    { name: 'Vídeos para tráfego pago', text: 'Gravo e edito peças para anúncios, com uma abertura que apresenta o problema, uma demonstração e uma chamada para ação.' },
    { name: 'Cobertura de eventos', text: 'Acompanho o evento e registro bastidores, conversas e momentos importantes para quem acompanha a marca pelas redes.' },
  ],
  partners: 'Tenho interesse em projetos com marcas de tecnologia, inteligência artificial, equipamentos audiovisuais e ferramentas para empreendedores.',
  deliverables: ['Roteiro próprio', 'Edição de vídeo', 'Narração', 'Legenda e copy', 'Publicação no meu perfil', 'Conteúdo para os canais da marca'],
  contact: { title: 'Vamos criar juntos?', conditions: 'Valores e disponibilidade sob consulta.' },
  seo: {
    description: 'Carlos Alberto, empreendedor e estrategista digital à frente da Agência Nebul. Portfólio, audiência no Instagram e parcerias em João Pessoa, PB.',
    image: './midia/perfil.webp',
  },
  theme: {
    ink: '#050505', paper: '#f6f5f2', gray: '#b4b4b4', panel: '#101010',
    serif: '"Bodoni Moda", "Times New Roman", serif', sans: '"Manrope", Arial, sans-serif',
  },
}
