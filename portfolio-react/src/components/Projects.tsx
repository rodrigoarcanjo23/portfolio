import { projects } from '../data';
import { Chips } from './Chips';
import { Value } from './Value';

export function Projects() {
  return (
    <section id="projetos" className="band deep">
      <div className="wrap">
        <h2>Projetos em produção</h2>
        <p style={{ color: 'var(--soft)' }}>
          Cada sistema nasceu de um problema real da operação, e eu fiz tudo: levantamento, modelagem do banco, back-end, interface, app e publicação.
        </p>
        {projects.map((p) => (
          <article className="case" key={p.title}>
            <div>
              <p className="kicker">{p.kicker}</p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              {p.numbers && (
                <div className="nums">
                  {p.numbers.map((n) => (
                    <div key={n.label}><strong>{n.value}</strong><span>{n.label}</span></div>
                  ))}
                </div>
              )}
              {p.bars && (
                <>
                  <div className="status" aria-label="Exemplo de status do painel">
                    {p.bars.map((b) => (
                      <div key={b.label}><span>{b.label}</span><i style={{ background: b.color, width: `${b.width}%` }} /></div>
                    ))}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--soft)', marginTop: 8 }}>Barras ilustrativas, sem dados reais.</p>
                </>
              )}
              {p.links && (
                <p className="repo">
                  {p.links.map((l, i) => (
                    <span key={l.href}>{i > 0 && ' · '}<a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></span>
                  ))}
                </p>
              )}
            </div>
            <dl>
              <div><dt>O problema</dt><dd><Value v={p.problem} /></dd></div>
              <div><dt>O que construí</dt><dd><ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul></dd></div>
              <div><dt>Stack</dt><dd><Chips items={p.stack} /></dd></div>
              <div><dt>Resultado</dt><dd>{p.result.map((r, i) => <span key={i}>{i > 0 && ' '}<Value v={r} /></span>)}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
