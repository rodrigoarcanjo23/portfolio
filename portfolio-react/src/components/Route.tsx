// Título de seção no estilo de uma requisição HTTP, como "02 · GET /projetos → 200".
export function Route({ n, method = 'GET', path, status = '200', note }: { n?: string; method?: string; path: string; status?: string; note?: string }) {
  const ok = status.startsWith('2');
  return (
    <p className="route">
      {n && <span className="route-n">{n}</span>}
      <span className={`route-m m-${method.toLowerCase()}`}>{method}</span>
      <span className="route-p">{path}</span>
      <span className="route-a">→</span>
      <span className={ok ? 'route-s ok' : 'route-s err'}>{status}</span>
      {note && <span className="route-note">· {note}</span>}
    </p>
  );
}
