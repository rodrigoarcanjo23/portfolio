// Telas recriadas para o portfólio, com dados fictícios. Não são capturas do sistema real.

const fmt = (n: number) => n.toLocaleString('pt-BR');

const entregas = [
  { nf: 'NF 10421', cliente: 'Loja Aurora', cidade: 'Fortaleza', uf: 'CE', transp: 'Rápido Norte', status: 'Entregue', tone: 'ok', prazo: 'no prazo' },
  { nf: 'NF 10422', cliente: 'Casa Horizonte', cidade: 'Recife', uf: 'PE', transp: 'TransSul', status: 'Em trânsito', tone: 'info', prazo: '2 d.u.' },
  { nf: 'NF 10425', cliente: 'Mercado Estrela', cidade: 'Belém', uf: 'PA', transp: 'Rápido Norte', status: 'Atrasada', tone: 'bad', prazo: '+3 d.u.' },
  { nf: 'NF 10428', cliente: 'Distribuidora Sol', cidade: 'Curitiba', uf: 'PR', transp: 'Via Brasil', status: 'Aguardando coleta', tone: 'warn', prazo: '4 d.u.' },
  { nf: 'NF 10430', cliente: 'Farma Exemplo', cidade: 'Natal', uf: 'RN', transp: 'TransSul', status: 'Em trânsito', tone: 'info', prazo: '1 d.u.' },
];

export function LogMock() {
  const kpis = [
    { label: 'NFs no período', value: fmt(842) },
    { label: 'Frete cotado', value: 'R$ 48.210' },
    { label: 'Frete real (CT-e)', value: 'R$ 49.035' },
    { label: '% frete médio', value: '4,3%' },
  ];
  return (
    <figure className="mock" aria-label="Tela recriada do painel de entregas, com dados fictícios">
      <div className="mock-bar"><i /><i /><i /><span>MunilaLog · Painel de entregas</span><em>ao vivo</em></div>
      <div className="mock-body">
        <div className="mock-kpis">
          {kpis.map((k) => <div key={k.label}><span>{k.label}</span><strong>{k.value}</strong></div>)}
        </div>
        <div className="mock-tabs">
          {['Datas do pedido', 'Destino e carga', 'Valores e frete', 'Prazos', 'Status'].map((t, i) => <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>)}
        </div>
        <div className="mock-table" role="table">
          <div className="tr th" role="row"><span>NF / cliente</span><span>Destino</span><span>Transportadora</span><span>Status</span><span>Prazo</span></div>
          {entregas.map((e) => (
            <div className="tr" role="row" key={e.nf}>
              <span><b>{e.nf}</b><small>{e.cliente}</small></span>
              <span>{e.cidade} · {e.uf}</span>
              <span>{e.transp}</span>
              <span><i className={'pill ' + e.tone}>{e.status}</i></span>
              <span className={e.tone === 'bad' ? 'late' : ''}>{e.prazo}</span>
            </div>
          ))}
        </div>
      </div>
      <figcaption>Tela recriada para o portfólio, com dados fictícios.</figcaption>
    </figure>
  );
}

// Mapa do armazém: 4 ruas × 8 módulos. Os endereços da onda são visitados em serpentina.
const ruas = ['A', 'B', 'C', 'D'];
const onda = ['A02', 'A05', 'A07', 'B06', 'B03', 'C01', 'C04', 'C08', 'D07', 'D02'];
const giro: Record<string, 'a' | 'b' | 'c'> = {};
ruas.forEach((r, ri) => {
  for (let m = 1; m <= 8; m++) giro[`${r}${String(m).padStart(2, '0')}`] = m <= 2 || (ri === 0 && m <= 4) ? 'a' : m <= 5 ? 'b' : 'c';
});

export function ErpMock() {
  return (
    <figure className="mock" aria-label="Tela recriada do mapa do armazém com uma onda de separação, com dados fictícios">
      <div className="mock-bar"><i /><i /><i /><span>ViaPro ERP · Onda de separação</span><em>FEFO</em></div>
      <div className="mock-body">
        <div className="mock-kpis">
          <div><span>Ordens na onda</span><strong>6</strong></div>
          <div><span>Endereços</span><strong>{onda.length}</strong></div>
          <div><span>Linhas</span><strong>23</strong></div>
          <div><span>Rota</span><strong>serpentina</strong></div>
        </div>
        <div className="wh">
          {ruas.map((r, ri) => (
            <div className="wh-row" key={r}>
              <span className="wh-rua">Rua {r}</span>
              {Array.from({ length: 8 }, (_, i) => {
                const id = `${r}${String(i + 1).padStart(2, '0')}`;
                const ordem = onda.indexOf(id);
                return (
                  <span key={id} className={`wh-cell g-${giro[id]}${ordem >= 0 ? ' pick' : ''}`} title={`${id}-N1`}>
                    {ordem >= 0 ? ordem + 1 : ''}
                  </span>
                );
              })}
              <span className="wh-dir">{ri % 2 === 0 ? '→' : '←'}</span>
            </div>
          ))}
        </div>
        <div className="wh-legend">
          <span><i className="g-a" />giro alto, perto da expedição</span>
          <span><i className="g-b" />giro médio</span>
          <span><i className="g-c" />giro baixo</span>
          <span><i className="pick" />ordem de visita da onda</span>
        </div>
      </div>
      <figcaption>Tela recriada para o portfólio, com dados fictícios.</figcaption>
    </figure>
  );
}
