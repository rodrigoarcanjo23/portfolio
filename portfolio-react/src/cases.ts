// Páginas de estudo de caso dos sistemas. Todo número e nome que aparece nas telas
// recriadas é fictício: nenhum dado real de empresa, cliente ou transportadora.

export type Module = { name: string; text: string };
export type Area = { title: string; icon: string; modules: Module[] };

export type Case = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  repos: { label: string; href: string }[];
  numbers: { value: string; label: string }[];
  flow: { title: string; steps: { name: string; text: string }[] };
  areas: Area[];
  automations?: { when: string; title: string; text: string }[];
  decisions: { title: string; text: string }[];
  stack: string[];
};

const gh = 'https://github.com/rodrigoarcanjo23/';

export const cases: Case[] = [
  {
    slug: 'munilalog',
    name: 'MunilaLog',
    tagline: 'Gestão logística da nota fiscal à entrega',
    intro:
      'Sistema web e Android que acompanha cada nota fiscal desde a entrada do pedido até a entrega, cruza tudo com os CT-es, as faturas e as tabelas de frete das transportadoras e avisa o que está atrasado antes que vire problema.',
    repos: [{ label: 'Repositório', href: gh + 'Controle-de-transportadoras-Munila' }],
    numbers: [
      { value: '16', label: 'telas internas, além do portal e do rastreio' },
      { value: '4', label: 'rotinas automáticas todos os dias' },
      { value: '1,6 MB → 453 KB', label: 'carregamento inicial depois da refatoração' },
      { value: '66 → 0', label: 'erros de lint depois da refatoração' },
    ],
    flow: {
      title: 'O caminho de uma nota fiscal',
      steps: [
        { name: 'Pedido', text: 'A NF entra pelo XML da NF-e e o cliente, a cidade e a UF são sugeridos pelo cadastro.' },
        { name: 'Faturamento', text: 'O prazo de entrega é calculado em dias úteis, a partir do histórico da rota.' },
        { name: 'Coleta', text: 'O romaneio é conferido por código de barras e o motorista assina na tela.' },
        { name: 'CT-e', text: 'O CT-e chega da SEFAZ ou por XML e é auditado contra a tabela de frete.' },
        { name: 'Entrega', text: 'O cliente recebe aviso automático e acompanha tudo por um link de rastreio.' },
        { name: 'Fatura', text: 'A fatura da transportadora é conferida CT-e a CT-e antes do pagamento.' },
      ],
    },
    areas: [
      {
        title: 'Operação',
        icon: 'box',
        modules: [
          { name: 'Painel de entregas', text: 'Tabela ao vivo com indicadores de carga, colunas agrupadas por etapa, filtros salvos, troca de status direto na linha e histórico de cada NF.' },
          { name: 'Central de alertas', text: 'Regras configuráveis para NF sem coleta, sem CT-e, frete acima do cotado, fatura vencendo e devolução parada.' },
          { name: 'Expedição', text: 'Romaneio de coleta, conferência do carregamento pela câmera do celular e assinatura do motorista.' },
          { name: 'Logística e SLA', text: 'Tempo real de trânsito por transportadora e UF, envelhecimento das NFs em aberto e entregas no prazo por mês.' },
          { name: 'Registro de CT-e', text: 'Importação por XML ou pela SEFAZ, com aviso de NF em dois CT-es e de CT-e sem NF no painel.' },
          { name: 'Devoluções', text: 'Logística reversa preenchida pelo XML da nota de devolução, com o custo do frete de volta.' },
          { name: 'Simulador de frete', text: 'Cubagem, peso taxado, valor pela tabela da transportadora, prazo previsto e meta do cliente antes de faturar.' },
        ],
      },
      {
        title: 'Análise e financeiro',
        icon: 'chart',
        modules: [
          { name: 'Painel de BI', text: 'Visão executiva com modo apresentação em tela cheia, fechamento do mês e exportação em PDF.' },
          { name: 'Gestão financeira', text: 'Custo de frete por NF, real contra cotado e lista do que contestar com cada transportadora.' },
          { name: 'Faturas de frete', text: 'Conferência de cada fatura CT-e a CT-e, sugestão do valor a contestar e aprovação do pagamento.' },
          { name: 'Avaliação mensal', text: 'Nota de 0 a 10 para cada transportadora, com critérios e pesos que a equipe ajusta.' },
          { name: 'Indicadores do armazém', text: 'Lançamento diário por área e divergências por tipo.' },
        ],
      },
      {
        title: 'Cadastros, acessos e portais',
        icon: 'globe',
        modules: [
          { name: 'Tabelas de frete', text: 'Faixas de peso, excedente, frete mínimo, ad valorem, GRIS, pedágio, ICMS e prazo contratado por UF.' },
          { name: 'Clientes, metas e produtos', text: 'Meta de frete por cliente e produtos com caixa master, tara e peso cubado.' },
          { name: 'Equipe e auditoria', text: 'Perfis de administrador e operador e registro de quem criou, editou ou apagou cada coisa.' },
          { name: 'Portal da transportadora', text: 'Link sem login para a transportadora informar ocorrências.' },
          { name: 'Rastreio público', text: 'Página para o cliente acompanhar a própria entrega.' },
        ],
      },
    ],
    automations: [
      { when: 'Todo dia, de manhã', title: 'Busca de CT-es na SEFAZ', text: 'Traz os CT-es emitidos contra a empresa e liga cada um às suas NFs.' },
      { when: 'Duas horas depois', title: 'Vigia da rotina', text: 'Confere se a busca terminou e manda e-mail se ela travou ou não rodou.' },
      { when: 'Segunda a sábado, 8h', title: 'Resumo de alertas', text: 'E-mail para a equipe com o que está atrasado ou em risco.' },
      { when: 'A cada mudança de status', title: 'Avisos aos clientes', text: 'Uma fila no banco envia o aviso de NF coletada e entregue, uma única vez.' },
    ],
    decisions: [
      { title: 'Segurança no banco', text: 'Row Level Security no PostgreSQL decide o que cada perfil pode ver e apagar, e não só a interface.' },
      { title: 'Tempo real', text: 'Mudanças feitas por outra pessoa aparecem no painel na hora, pelo Realtime do Supabase.' },
      { title: 'Regras em PL/pgSQL', text: 'Gatilhos montam a fila de avisos e o registro de auditoria dentro do próprio banco.' },
      { title: 'Leve com milhares de NFs', text: 'Cada tela é carregada sob demanda e as tabelas mostram 100 linhas por vez.' },
      { title: 'Um código, dois lugares', text: 'O mesmo React roda na web e como app Android com o Capacitor.' },
      { title: 'Pensado para o dia a dia', text: 'Atalhos de teclado, busca que ignora acentos, tema claro e escuro e avisos no lugar dos alertas do navegador.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'RLS', 'Realtime', 'PL/pgSQL', 'Vercel Functions', 'Vercel Cron', 'Resend', 'Capacitor', 'ZXing', 'Recharts', 'jsPDF'],
  },
  {
    slug: 'viapro-erp',
    name: 'ViaPro ERP',
    tagline: 'ERP com WMS: armazém, compras, produção e financeiro',
    intro:
      'ERP feito para um distribuidor e montador de produtos, com o armazém no centro: cada item tem endereço, lote e validade, e toda regra de estoque roda no servidor, para que a web, o app e o coletor Android mostrem sempre o mesmo número.',
    repos: [
      { label: 'Repositório da API', href: gh + 'munila-backend' },
      { label: 'Repositório da web', href: gh + 'munila-frontend' },
    ],
    numbers: [
      { value: '36', label: 'telas em 8 áreas do sistema' },
      { value: '45', label: 'modelos no banco de dados' },
      { value: '150+', label: 'endpoints na API REST' },
      { value: '3', label: 'interfaces na mesma API: web, app e coletor' },
    ],
    flow: {
      title: 'O caminho de um produto no armazém',
      steps: [
        { name: 'Compra', text: 'A sugestão de compras usa ponto de pedido, lead time e estoque de segurança.' },
        { name: 'Recebimento', text: 'O XML da NF-e vira entrada, com conversão de caixa para unidade, lote e validade.' },
        { name: 'Endereçamento', text: 'O item vai para uma rua, módulo e nível, com etiqueta de código de barras.' },
        { name: 'Produção', text: 'O PCP transforma componentes em produto montado, com consumo padrão contra o real.' },
        { name: 'Separação', text: 'As ordens viram ondas com rota otimizada e o lote que vence primeiro sai primeiro.' },
        { name: 'Inventário', text: 'A contagem cega confere o sistema e cada sobra precisa de documento.' },
      ],
    },
    areas: [
      {
        title: 'Armazém (WMS)',
        icon: 'box',
        modules: [
          { name: 'Estoque e transferências', text: 'Saldo por produto, armazém e lote, com transferência entre armazéns e Kardex de cada movimento.' },
          { name: 'Ordens e ondas de separação', text: 'Prioridade, separação FEFO e ondas com rota em serpentina desenhada no mapa.' },
          { name: 'Mapa e slotting', text: 'Mapa do armazém e sugestão de onde guardar cada item pelo giro, com curva ABC e zona dourada.' },
          { name: 'Inventário cíclico', text: 'Contagem cega por lote, com as faltas virando ajuste de inventário.' },
          { name: 'Sobras, validade e avarias', text: 'Sobra sem NF resolvida com documento, alertas de vencimento e controle de perdas.' },
        ],
      },
      {
        title: 'Suprimentos',
        icon: 'cart',
        modules: [
          { name: 'Pedidos de compra', text: 'Pedido enviado ao fornecedor por e-mail e acompanhado até a chegada.' },
          { name: 'Sugestão de compras', text: 'Quanto comprar de cada item para cobrir o período, com valor total estimado.' },
          { name: 'Entrada por NF-e', text: 'Leitura do XML com fator de conversão, lote, validade e duplicatas que já vão para o financeiro.' },
        ],
      },
      {
        title: 'Produção (PCP)',
        icon: 'code',
        modules: [
          { name: 'Central do PCP e ordens', text: 'Ordens de produção abertas, em produção, atrasadas e que entregam hoje.' },
          { name: 'Plano mestre e MRP', text: 'Do plano de produção à lista do que falta comprar, pelas fichas técnicas.' },
          { name: 'Programação e capacidade', text: 'Carga de cada recurso para saber onde está o gargalo.' },
          { name: 'Transformação', text: 'Receitas, requisições, rendimento e trilha de auditoria em hash encadeado (SHA-256) com aprovação de um segundo usuário.' },
        ],
      },
      {
        title: 'Gestão, BI e financeiro',
        icon: 'chart',
        modules: [
          { name: 'Painel do dia', text: 'Filas, agenda de recebimentos, produção e quem está operando hoje, atualizado a cada 2 minutos.' },
          { name: 'Painel de BI', text: 'Previsão de demanda pelo método de Holt, capital parado, matriz ABC × XYZ e OTIF de fornecedores.' },
          { name: 'Contas e fluxo de caixa', text: 'Contas a pagar e a receber e saldo previsto para as próximas semanas.' },
          { name: 'Usuários e auditoria', text: 'Acessos por perfil e histórico de tudo o que cada pessoa fez.' },
        ],
      },
    ],
    decisions: [
      { title: 'Regra no servidor', text: 'Saldo, lote e validade são calculados só na API, então nenhuma tela mostra um número diferente da outra.' },
      { title: 'Banco bem modelado', text: '45 modelos no Prisma sobre PostgreSQL, com endereço, lote e movimento como entidades próprias.' },
      { title: 'Auditoria que não se apaga', text: 'Cada transformação gera um elo de hash ligado ao anterior, então qualquer alteração fica visível.' },
      { title: 'Feito para o corredor', text: 'Leitura de código de barras, etiquetas e um coletor Android usando a mesma API do escritório.' },
      { title: 'Planejamento de verdade', text: 'MRP, plano mestre e previsão de demanda escritos do zero, sem biblioteca pronta.' },
      { title: 'API tipada', text: 'Node.js com TypeScript estrito, Express 5 e autenticação JWT com senhas em bcrypt.' },
    ],
    stack: ['Node.js 22', 'TypeScript', 'Express 5', 'Prisma', 'PostgreSQL 16', 'JWT', 'bcrypt', 'Nodemailer', 'React 19', 'Vite', 'React Router 7', 'Recharts', 'jsPDF', 'JsBarcode', 'Render', 'Vercel'],
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
