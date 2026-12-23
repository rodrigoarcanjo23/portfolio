import { Icon } from './Icon';

export function NotFound({ path }: { path: string }) {
  return (
    <main className="nf wrap">
      <p className="route"><span className="route-m m-get">GET</span><span className="route-p">/{path}</span><span className="route-a">→</span><span className="route-s err">404</span></p>
      <pre className="nf-json">{`{
  "status": 404,
  "erro": "Rota não encontrada",
  "rota": "/${path}",
  "dica": "Talvez você queira ver os projetos"
}`}</pre>
      <a className="btn solid" href="/">Voltar ao início <Icon name="arrow" size={18} /></a>
    </main>
  );
}
