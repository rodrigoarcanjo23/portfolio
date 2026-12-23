const links = [
  ['#projetos', 'Projetos'],
  ['#sites', 'Sites'],
  ['#experiencia', 'Experiência'],
  ['#formacao', 'Formação'],
  ['#habilidades', 'Habilidades'],
  ['#contato', 'Contato'],
];

export function Nav({ name }: { name: string }) {
  return (
    <nav aria-label="Seções">
      <div className="wrap">
        <b>{name}</b>
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
