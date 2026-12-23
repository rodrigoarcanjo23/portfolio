// Peças de design gráfico feitas para a Munila. As fotos vêm do site da Munila
// (munila.com.br) e os posts são incorporados direto do Instagram da marca.

const up = 'https://munila.com.br/wp-content/uploads/';

export const packaging: { line: string; items: { name: string; src: string }[] }[] = [
  {
    line: 'Linha Infantil',
    items: [
      { name: 'Tchau Funga Funga', src: up + '2026/04/WhatsApp-Image-2026-02-24-at-17.30.53-1-copiar-600x1000.png' },
      { name: 'Passa Febre Bichinhos', src: up + '2025/09/WhatsApp-Image-2025-05-14-at-15.05.28-copiar-600x900.png' },
      { name: 'Picadinha de Amor', src: up + '2026/10/WhatsApp-Image-2026-10-09-at-11.09.54-copiar1-600x600.png' },
      { name: 'Aliviar', src: up + '2025/09/Lota-02.jpg' },
      { name: 'Tá na Mão', src: up + '2025/12/MUNILA-AF_Lenco_Umedecido_unid_Munila-A3-PNG-scaled-600x424.png' },
      { name: 'Puxa Saco', src: up + '2025/12/Munila-3Rolos-Azul_A3_300dpi-scaled-600x424.png' },
    ],
  },
  {
    line: 'Meu Banho',
    items: [
      { name: 'Esfrega Esfrega', src: up + '2025/09/03-768x768.png' },
      { name: 'Luva Esfoliante', src: up + '2025/09/26-768x513.png' },
      { name: 'Esponja Vegetal', src: up + '2025/09/24-768x513.png' },
    ],
  },
  {
    line: 'Lupas de leitura',
    items: [
      { name: 'Essential Feminina', src: up + '2025/09/WhatsApp-Image-2025-05-14-at-16.06.22-1-600x900.jpeg' },
      { name: 'Collection', src: up + '2025/09/WhatsApp-Image-2025-05-14-at-16.47.37-600x600.jpeg' },
      { name: 'Kit Essential Masculino', src: up + '2026/10/Lupas-Azul-2-copy-600x600.jpg' },
    ],
  },
];

export const posts = ['DgyGOz4BD9H', 'DgiB2rOPFjw', 'De13IGHvFrE', 'DeeqOvRPBx0', 'DeHgLTultq3', 'DZLX3RcP7qo'];

export const designWork = [
  { title: 'Embalagens', text: 'Arte das caixas, blisters e cartelas das linhas da marca, do conceito ao arquivo para a gráfica.' },
  { title: 'Identidade das linhas', text: 'Cores, personagens e tipografia que fazem cada linha ser reconhecida na prateleira.' },
  { title: 'Campanhas', text: 'Posts e peças para o Instagram da marca, incluindo campanhas de datas especiais.' },
  { title: 'Catálogo e site', text: 'Catálogo de produtos e o site da Munila, com as mesmas peças em todos os canais.' },
];
