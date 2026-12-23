import { projects } from '../data';
import { Chips } from './Chips';
import { Icon } from './Icon';
import { Value } from './Value';
import { Route } from './Route';

export function Projects() {
  return (
    <section id="projetos" className="band">
      <div className="wrap">
        <Route n="02" path="/projetos" note={`${projects.length} itens`} />
        <h2>Sistemas que resolvem problemas reais</h2>
        <p className="sub">Em cada um fiz tudo: levantamento, modelagem do banco, back-end, interface, app e publicação.</p>
        {projects.map((p) => (
          <article className="card project" key={p.title}>
            <div className="winbar"><i /><i /><i />{p.path}</div>
            <div className="body">
              <div>
                <p className="kicker">{p.kicker}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.numbers && (
                  <div className="nums">
                    {p.numbers.map((n) => <div key={n.label}><strong>{n.value}</strong><span>{n.label}</span></div>)}
                  </div>
                )}
                {p.bars && (
                  <>
                    <div className="status" aria-label="Exemplo de status do painel">
                      {p.bars.map((b) => (
                        <div key={b.label}><span>{b.label}</span><i style={{ background: b.color, width: `${b.width}%`, boxShadow: `0 0 12px ${b.color}` }} /></div>
                      ))}
                    </div>
                    <p style={{ fontSize: 13, marginTop: 8 }}>Barras ilustrativas, sem dados reais.</p>
                  </>
                )}
                {(p.links || p.caseSlug) && (
                  <div className="repo">
                    {p.caseSlug && <a className="btn solid" href={`/${p.caseSlug}`}>Ver o sistema por dentro<Icon name="arrow" size={18} /></a>}
                    {p.links?.map((l) => (
                      <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer"><Icon name="github" size={18} />{l.label}</a>
                    ))}
                  </div>
                )}
              </div>
              <dl>
                <div><dt>problema</dt><dd><Value v={p.problem} /></dd></div>
                <div><dt>o que construí</dt><dd><ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul></dd></div>
                <div><dt>stack</dt><dd><Chips items={p.stack} /></dd></div>
                <div><dt>resultado</dt><dd>{p.result.map((r, i) => <span key={i}>{i > 0 && ' '}<Value v={r} /></span>)}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
