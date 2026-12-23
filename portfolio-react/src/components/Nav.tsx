const links = [
  ['#projetos', 'Projetos'],
  ['#sites', 'Sites'],
  ['#experiencia', 'Experiência'],
  ['#habilidades', 'Habilidades'],
];

export function Nav() {
  return (
    <nav aria-label="Seções">
      <div className="wrap">
        <a className="logo" href="#topo">&lt;Rodrigo<span>Arcanjo</span> /&gt;</a>
        {links.map(([href, label]) => (
          <a key={href} className="link" href={href}>{label}</a>
        ))}
        <a className="btn pink" href="#contato" style={{ minHeight: 40, padding: '0 16px' }}>Contato</a>
      </div>
    </nav>
  );
}
