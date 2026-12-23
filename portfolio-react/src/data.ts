// Todo o conteúdo do portfólio fica aqui. Para completar um campo marcado
// como { fill: '...' }, troque o objeto pelo texto final.
export type Text = string | { fill: string };

export const profile = {
  name: 'Rodrigo Arcanjo',
  role: 'Desenvolvedor Full Stack',
  city: 'Fortaleza, CE',
  greeting: 'Olá, eu sou',
  headline: 'Construo sistemas que rodam a operação de verdade.',
  roles: ['Desenvolvedor Full Stack', 'React, Next.js e Node.js', 'Java e Spring Boot', 'UX/UI e Design'],
  photo: '/rodrigo.jpg',
  available: 'Disponível para novas oportunidades',
  bio: 'Desenvolvo software desde 2020. Sou graduado em Análise e Desenvolvimento de Sistemas e pós-graduando em Engenharia de Software. Atuo como desenvolvedor full stack e freelancer, entregando sistemas web, APIs e apps com foco em desempenho, escalabilidade e manutenibilidade. Também trabalho com UX/UI e design.',
  tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Java e Spring Boot', 'PostgreSQL', 'MySQL', 'Supabase', 'Docker', 'UX/UI'],
};

export const stats = [
  { value: '3', label: 'sistemas que construí e coloquei em produção' },
  { value: '8', label: 'sites e lojas online publicados' },
  { value: '2020', label: 'ano em que comecei a programar' },
  { value: '11', label: 'trilhas concluídas na Alura, além da graduação em ADS' },
];

export type Project = {
  path: string;
  kicker: string;
  title: string;
  summary: string;
  numbers?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  caseSlug?: string;
  problem: Text;
  built: string[];
  builtFill?: string;
  stack: string[];
  result: Text[];
  bars?: { label: string; color: string; width: number }[];
};

const gh = 'https://github.com/rodrigoarcanjo23/';

export const projects: Project[] = [
  {
    path: '~/projetos/viapro-erp',
    caseSlug: 'viapro-erp',
    kicker: 'ERP + WMS · Munila',
    title: 'ViaPro ERP: armazém, produção, compras e financeiro num só sistema',
    summary: 'Substituiu planilhas e um sistema legado de um distribuidor e montador de produtos. A regra de estoque fica toda no servidor, então web e app sempre mostram o mesmo número.',
    numbers: [
      { value: '45', label: 'modelos no banco' },
      { value: '150+', label: 'endpoints na API' },
      { value: '47', label: 'telas na versão web' },
    ],
    links: [
      { label: 'Repositório da API', href: gh + 'munila-backend' },
      { label: 'Repositório da web', href: gh + 'munila-frontend' },
    ],
    problem: 'A empresa controlava estoque, produção e compras em planilhas e num sistema antigo, sem saber com precisão o que entrava, o que saía e onde cada item estava.',
    built: [
      'Estoque e Kardex por produto, lote, armazém e endereço (rua, módulo, nível), com etiquetas de código de barras.',
      'WMS com separação FEFO, ondas com rota em serpentina e slotting por giro, usando curva ABC e zona dourada.',
      'Inventário cíclico com contagem cega e entrada de mercadoria pelo XML da NF-e.',
      'Compras com ponto de pedido, lead time e estoque de segurança, e PCP com plano mestre e MRP.',
      'Módulo de transformação com trilha de auditoria em hash encadeado (SHA-256) e aprovação por um segundo usuário.',
      'BI com previsão de demanda pelo método de Holt, matriz ABC × XYZ e OTIF de fornecedores.',
      'Financeiro com contas a pagar e receber e fluxo de caixa projetado.',
    ],
    stack: ['Node.js 22', 'TypeScript', 'Express 5', 'Prisma', 'PostgreSQL 16', 'JWT e bcrypt', 'React 19', 'Vite', 'React Router 7', 'Recharts', 'Render', 'Vercel'],
    result: ['Colocado em uso na operação da empresa, com web, app de celular e coletor Android consumindo a mesma API.', { fill: 'Preencher: um número de impacto, como itens controlados ou tempo poupado' }],
  },
  {
    path: '~/projetos/munilalog',
    caseSlug: 'munilalog',
    kicker: 'Logística · Munila',
    title: 'MunilaLog: entregas, fretes e transportadoras de ponta a ponta',
    summary: 'Acompanha cada nota fiscal do faturamento até a entrega e cruza tudo com os CT-es, as faturas e as tabelas de frete. Funciona na web e como app Android.',
    numbers: [{ value: '1,6 MB → 453 KB', label: 'carregamento inicial depois da refatoração' }],
    links: [{ label: 'Repositório do MunilaLog', href: gh + 'Controle-de-transportadoras-Munila' }],
    problem: 'O controle logístico vivia em planilhas: era difícil saber o que estava atrasado, se o frete cobrado estava certo e qual transportadora entregava melhor.',
    built: [
      'Painel de entregas em tempo real, com importação de NF-e e CT-e por XML e rateio do frete.',
      'Central de alertas e e-mail diário automático com o que está atrasado ou em risco.',
      'Prazos em dias úteis aprendidos com o histórico de cada rota.',
      'Expedição com romaneio e conferência por código de barras, inclusive pela câmera do celular.',
      'Auditoria de cada CT-e pela tabela de frete e conferência automática das faturas.',
      'Avaliação mensal das transportadoras com nota de 0 a 10 e painel de BI com modo apresentação e PDF.',
      'Portal do transportador sem login e link público de rastreio para o cliente.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL com RLS', 'Realtime', 'PL/pgSQL', 'Vercel Functions e Cron', 'Resend', 'Capacitor', 'Recharts', 'ZXing'],
    result: ['Substituiu as planilhas de controle logístico da empresa.', { fill: 'Preencher: um número de impacto, como entregas acompanhadas ou economia com contestações de frete' }],
  },
  {
    path: '~/projetos/doc-em-dia',
    kicker: 'SaaS web e Android',
    title: 'DOC em dia: gestor de vencimentos de licenças e documentos',
    summary: 'Controla a validade de licenças, laudos e documentos obrigatórios, como ASO, PCMSO e AVCB, e avisa antes que vençam.',
    bars: [
      { label: 'Vencidos', color: 'var(--red)', width: 30 },
      { label: 'Vencem em 30 dias', color: 'var(--amber)', width: 22 },
      { label: 'Em dia', color: 'var(--green)', width: 100 },
    ],
    problem: 'Consultorias e empresas com muitos documentos perdem prazos de renovação, e um documento vencido pode gerar multa ou interdição.',
    built: [
      'Painel com o status de cada documento e cadastro de empresas pelo CNPJ.',
      'Anexo do PDF, fluxo de renovação com histórico e importação de Excel.',
      'Robô diário que manda alertas por e-mail aos 60, 30, 15 e 7 dias.',
      'Vários usuários, cada um vendo só os próprios dados.',
    ],
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL com RLS', 'Storage', 'Capacitor', 'Node.js', 'GitHub Actions', 'EmailJS', 'Vercel'],
    result: ['Em uso, enviando relatórios automáticos todos os dias.', { fill: 'Preencher: quantos documentos ou empresas acompanha' }],
  },
  {
    path: '~/projetos/pedidos-satelite',
    kicker: 'API Java · integrado ao ViaPro ERP',
    title: 'Pedidos Satélite: captação de pedidos para vendedores externos',
    summary: 'Sistema separado do ERP para representantes de vendas montarem pedidos, com regras que impedem mudar um pedido depois que ele vai para o financeiro.',
    links: [
      { label: 'Repositório da API', href: gh + 'sistema-pedidos-satelite' },
      { label: 'Repositório da web', href: gh + 'frontend-pedidos-satelite' },
    ],
    problem: 'Pedidos de vendedores externos mudavam depois de enviados ao faturamento, e o preço digitado na rua podia não bater com o do sistema.',
    built: [
      'Máquina de estados do pedido: rascunho, enviado ao financeiro e cancelado por revisão, com trava de edição.',
      'Revisão que cancela o pedido travado e cria uma nova versão, sem perder o histórico.',
      'Consulta ao ViaPro ERP no momento da venda para gravar o preço e o nome reais do produto.',
      'Webhook para as transportadoras atualizarem o rastreio do pedido.',
      'Tratamento de erros centralizado, com respostas claras para a interface.',
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'PostgreSQL', 'RestClient', 'React', 'TypeScript', 'Tailwind CSS'],
    result: ['Mostra o mesmo cuidado com regra de negócio do ERP, agora com Java e Spring Boot.'],
  },
];

export const sites: { icon: string; title: string; href?: string; text: string; fill?: string; tags: string[] }[] = [
  { icon: 'globe', title: 'munila.com.br', href: 'https://munila.com.br/', text: 'Site institucional da Munila, com história, marcas, catálogo de produtos, blog e contato.', tags: ['WordPress', 'Elementor'] },
  { icon: 'globe', title: 'beegreen.eco.br', href: 'https://beegreen.eco.br/', text: 'Site da Beegreen, marca de cuidados pessoais naturais e veganos, com produtos, blog e formulário que abre a conversa no WhatsApp.', tags: ['WordPress', 'Elementor'] },
  { icon: 'globe', title: '60fitmais.com.br', href: 'https://60fitmais.com.br/', text: 'Site do 60+FIT, treino online para pessoas acima de 60 anos, com planos, perguntas frequentes e blog.', tags: ['WordPress', 'Elementor'] },
  { icon: 'globe', title: 'drfernandoaragao.com.br', href: 'https://drfernandoaragao.com.br/', text: 'Site de um cirurgião facial em São Luís, com procedimentos, galeria de antes e depois por procedimento, perguntas frequentes e agendamento pelo WhatsApp.', tags: ['Site institucional', 'Responsivo', 'SEO'] },
  { icon: 'globe', title: 'artontec.com.br', href: 'https://artontec.com.br/', text: 'Site de uma empresa de engenharia contra incêndio, com serviços, especialidades e formulário de contato que envia os dados para o WhatsApp.', tags: ['Site institucional', 'Captação de contatos'] },
  { icon: 'globe', title: 'agenciasocialbrasil.com.br', href: 'https://agenciasocialbrasil.com.br/', text: 'Landing page de uma agência de marketing digital, com serviços, processo, resultados de clientes e formulário que abre a conversa no WhatsApp.', tags: ['Landing page', 'Captação de contatos'] },
  { icon: 'cart', title: 'Zaraki Bettas', href: 'https://zaraki-bettas.vercel.app/', text: 'Loja de peixes Betta em Fortaleza, com catálogo filtrável, pedido enviado pronto pelo WhatsApp, Pix com QR Code e um painel para o lojista cadastrar peixes, fotos e vídeos pelo celular.', tags: ['React', 'Vite', 'Vercel Functions', 'Vercel Blob'] },
  { icon: 'cart', title: 'Litrufas', href: 'https://lintrufas.vercel.app/', text: 'Loja de trufas artesanais com 16 sabores, carrinho e pedido que chega pronto no WhatsApp da loja.', tags: ['React', 'Vite', 'Vercel'] },
  { icon: 'box', title: 'Embalagens Munila', href: '/design', text: 'Criação das artes das embalagens dos produtos da marca, além de catálogos e peças de comunicação.', tags: ['Design de embalagem', 'Photoshop', 'Identidade visual'] },
];

export const experience: { period: Text; title: string; text: Text[]; now?: boolean }[] = [
  { period: { fill: 'Preencher período' }, title: 'Desenvolvedor Full Stack freelancer.', text: ['Criei o DOC em dia e desenvolvi sites e lojas online para pequenos negócios, como a Zaraki Bettas e a Litrufas, do levantamento à publicação e manutenção.'], now: true },
  { period: 'out/2024 a dez/2026', title: 'Munila: designer gráfico, com desenvolvimento de sistemas.', text: ['Criei o ViaPro ERP e o MunilaLog, desenvolvi os sites da Munila e da Beegreen e criei as artes das embalagens dos produtos.'] },
  { period: '2023 a 2025', title: 'RCS Tecnologia: designer gráfico.', text: [{ fill: 'Preencher: principais entregas' }] },
];

export const education = {
  academic: [
    { title: 'Pós-graduação em Engenharia de Software, em andamento', detail: { fill: 'Preencher: instituição e previsão de conclusão' } as Text },
    { title: 'Graduação em Análise e Desenvolvimento de Sistemas', detail: { fill: 'Preencher: instituição e ano' } as Text },
  ],
  backend: [
    'Java com Orientação a Objetos, 121h, 2022 a 2023',
    'Testes automatizados com TDD e JUnit, 2023',
    'Java Web com Servlets e MVC, 26h, 2023',
    'Spring Boot 3: API REST, segurança, documentação, testes e deploy, 32h, 2023',
    'C# e Orientação a Objetos, 39h, 2022 a 2023',
  ],
  frontend: [
    'Front-end: HTML, CSS, JavaScript, acessibilidade, SEO e layouts responsivos, 114h, 2022',
    'TypeScript, 31h, 2022',
    'React com JavaScript: React Router, Context API, Styled Components e migração para TypeScript, 64h, 2024',
    'Inglês do A1 ao B1 pré-intermediário, 60h, 2025',
  ],
};

export const skills = [
  { icon: 'code', title: 'Front-end e mobile', items: ['React', 'Next.js', 'React Router', 'Context API', 'TypeScript', 'JavaScript', 'Vite', 'HTML e CSS responsivo', 'Acessibilidade', 'SEO', 'Angular', 'Capacitor', 'Android Studio'] },
  { icon: 'server', title: 'Back-end e dados', items: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'MySQL', 'PL/pgSQL', 'Supabase', 'Firebase', 'RLS', 'JWT', 'APIs REST', 'Java', 'Spring Boot', 'C#', 'TDD e JUnit'] },
  { icon: 'palette', title: 'Entrega e design', items: ['Git e GitHub', 'Docker', 'GitHub Actions', 'Vercel e Cron', 'Render', 'WordPress', 'Elementor', 'UI/UX e design system', 'Design de embalagem', 'Photoshop', 'IA no desenvolvimento', 'Inglês B1'] },
];

export const contact: { label: string; icon: string; value: Text; href?: string }[] = [
  { label: 'E-mail', icon: 'mail', value: 'rodrigoarcanjo690@gmail.com', href: 'mailto:rodrigoarcanjo690@gmail.com' },
  { label: 'LinkedIn', icon: 'linkedin', value: 'linkedin.com/in/rodrigoarcanjo25', href: 'https://www.linkedin.com/in/rodrigoarcanjo25/' },
  { label: 'GitHub', icon: 'github', value: 'github.com/rodrigoarcanjo23', href: 'https://github.com/rodrigoarcanjo23' },
  { label: 'Currículo', icon: 'briefcase', value: { fill: 'Preencher: link do PDF' } },
];

export const techStrip = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'Supabase', 'Firebase', 'Docker', 'Vercel', 'GitHub Actions', 'Capacitor'];

export const codeCard = [
  { k: 'GET', v: ' /rodrigo-arcanjo' },
  { k: '200', v: ' OK · 42ms' },
  { k: '', v: '{' },
  { k: '  "cargo"', v: ': "Full Stack",' },
  { k: '  "stack"', v: ': ["React", "Node", "Java"],' },
  { k: '  "emProducao"', v: ': 3,' },
  { k: '  "disponivel"', v: ': true' },
  { k: '', v: '}' },
];
