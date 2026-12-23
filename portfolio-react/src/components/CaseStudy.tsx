import { useEffect } from 'react';
import type { Case } from '../cases';
import { profile } from '../data';
import { Chips } from './Chips';
import { Icon } from './Icon';
import { Route } from './Route';
import { ErpMock, LogMock } from './Mocks';

export function CaseStudy({ c }: { c: Case }) {
  useEffect(() => {
    document.title = `${c.name} · ${profile.name}`;
    window.scrollTo(0, 0);
  }, [c]);

  return (
    <main className="case">
      <nav aria-label="Navegação">
        <div className="wrap">
          <a className="logo" href="/">&lt;Rodrigo<span>Arcanjo</span> /&gt;</a>
          <a className="btn" href="/#projetos" style={{ minHeight: 40, padding: '0 16px' }}><span className="flip"><Icon name="arrow" size={18} /></span>Voltar aos projetos</a>
        </div>
      </nav>

      <header className="wrap case-hero">
        <Route path={`/projetos/${c.slug}`} />
        <h1>{c.name}</h1>
        <p className="case-tag">{c.tagline}</p>
        <p className="lead">{c.intro}</p>
        <div className="btns">
          {c.repos.map((r) => (
            <a key={r.href} className="btn" href={r.href} target="_blank" rel="noreferrer"><Icon name="github" size={18} />{r.label}</a>
          ))}
          <a className="btn pink" href="/#contato">Quero ver funcionando</a>
        </div>
        <div className="case-nums">
          {c.numbers.map((n) => <div key={n.label} className="card"><strong>{n.value}</strong><span>{n.label}</span></div>)}
        </div>
      </header>

      <section className="wrap band">
        {c.slug === 'munilalog' ? <LogMock /> : <ErpMock />}
      </section>

      <section className="wrap band" style={{ paddingTop: 0 }}>
        <p className="eyebrow">// fluxo</p>
        <h2>{c.flow.title}</h2>
        <ol className="flow">
          {c.flow.steps.map((s, i) => (
            <li key={s.name} className="card"><span className="flow-n">{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap band" style={{ paddingTop: 0 }}>
        <p className="eyebrow">// módulos</p>
        <h2>O que o sistema faz</h2>
        {c.areas.map((a) => (
          <div key={a.title} className="area">
            <h3><span className="ico"><Icon name={a.icon} /></span>{a.title}</h3>
            <div className="grid3">
              {a.modules.map((m) => <div key={m.name} className="card tile"><h4>{m.name}</h4><p>{m.text}</p></div>)}
            </div>
          </div>
        ))}
      </section>

      {c.automations && (
        <section className="wrap band" style={{ paddingTop: 0 }}>
          <p className="eyebrow">// rotinas automáticas</p>
          <h2>O que roda sozinho</h2>
          <ul className="timeline">
            {c.automations.map((a) => <li key={a.title}><span className="when">{a.when}</span><strong>{a.title}.</strong> {a.text}</li>)}
          </ul>
        </section>
      )}

      <section className="wrap band" style={{ paddingTop: 0 }}>
        <p className="eyebrow">// decisões técnicas</p>
        <h2>Como foi construído</h2>
        <div className="grid3">
          {c.decisions.map((d) => <div key={d.title} className="card tile"><h4>{d.title}</h4><p>{d.text}</p></div>)}
        </div>
        <div className="case-stack"><Chips items={c.stack} /></div>
      </section>

      <section className="wrap band" style={{ paddingTop: 0 }}>
        <div className="card case-cta">
          <div>
            <h2>Quer ver o {c.name} por dentro?</h2>
            <p className="sub">Os dados da empresa são reais e ficam protegidos, então mostro o sistema funcionando numa conversa.</p>
          </div>
          <a className="btn solid" href="mailto:rodrigoarcanjo690@gmail.com"><Icon name="mail" size={18} />Mandar e-mail</a>
        </div>
      </section>

      <footer>{'</>'} feito por {profile.name} com React, TypeScript e Vite · {profile.city}</footer>
    </main>
  );
}
