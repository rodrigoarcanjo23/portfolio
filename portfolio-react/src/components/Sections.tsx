import { useEffect, useState } from 'react';
import { contact, education, experience, sites, skills, stats, techStrip } from '../data';
import { Chips } from './Chips';
import { Route } from './Route';
import { Icon } from './Icon';
import { Value, isFill } from './Value';

const prod = import.meta.env.PROD;

export function Strip() {
  const items = [...techStrip, ...techStrip];
  return (
    <div className="strip" aria-label={`Tecnologias: ${techStrip.join(', ')}`}>
      <div className="track" aria-hidden="true">{items.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="band" aria-label="Números" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <div className="stats">
          {stats.map((s) => <div className="card stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}

export function Sites() {
  return (
    <section id="sites" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Route n="03" path="/sites" note={`${sites.length} itens`} />
        <h2>Da interface à embalagem</h2>
        <p className="sub">Além dos sistemas, desenvolvo sites institucionais e e-commerces, e crio identidade visual e embalagens.</p>
        <div className="grid3">
          {sites.map((s) => (
            <section className="card tile" key={s.title}>
              <div className="ico"><Icon name={s.icon} /></div>
              <h3>{s.href ? (s.href.startsWith('/') ? <a href={s.href}>{s.title} <Icon name="arrow" size={15} /></a> : <a href={s.href} target="_blank" rel="noreferrer">{s.title} <Icon name="external" size={15} /></a>) : s.title}</h3>
              <p>{s.text} {s.fill && !prod && <span className="fill">{s.fill}</span>}</p>
              <Chips items={s.tags} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experiencia" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Route n="04" path="/experiencia" />
        <h2>Onde eu trabalhei</h2>
        <ol className="time">
          {experience.map((e) => (
            <li key={e.title} className={e.now ? 'now' : undefined}>
              {!(prod && isFill(e.period)) && <b><Value v={e.period} /></b>}
              <strong>{e.title}</strong>
              <span>{e.text.map((t, i) => <Value key={i} v={t} />)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="formacao" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Route n="06" path="/formacao" />
        <h2>Estudo contínuo</h2>
        <div className="grid3">
          <section className="card tile">
            <div className="ico"><Icon name="cap" /></div>
            <h3>Acadêmica</h3>
            {education.academic.map((a) => <p key={a.title}><b style={{ color: 'var(--ink)' }}>{a.title}</b><br /><Value v={a.detail} /></p>)}
          </section>
          <section className="card tile">
            <div className="ico"><Icon name="server" /></div>
            <h3>Back-end na Alura</h3>
            <ul className="list">{education.backend.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
          <section className="card tile">
            <div className="ico"><Icon name="code" /></div>
            <h3>Front-end na Alura</h3>
            <ul className="list">{education.frontend.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="habilidades" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Route n="05" path="/stack" />
        <h2>Ferramentas do dia a dia</h2>
        <div className="grid3">
          {skills.map((g) => (
            <section className="card tile" key={g.title}>
              <div className="ico"><Icon name={g.icon} /></div>
              <h3>{g.title}</h3>
              <Chips items={g.items} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function useClock() {
  const fmt = () => new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = window.setInterval(() => setT(fmt()), 20000); return () => window.clearInterval(id); }, []);
  return t;
}

export function Contact() {
  const clock = useClock();
  const items = contact.filter((c) => !(prod && isFill(c.value)));
  return (
    <section id="contato" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="conn"><span><i />HTTP/1.1 200 OK · conexão aberta</span><span>Fortaleza, CE · {clock} (GMT-3)</span></div>
        <div className="card cta">
          <div>
            <Route n="07" method="POST" path="/contato" status="201" note="Created" />
            <h2>Tem uma vaga ou um projeto?</h2>
            <p className="sub">Estou disponível para vagas de desenvolvedor, presenciais em Fortaleza ou remotas, e para projetos como freelancer. Posso mostrar os sistemas funcionando numa conversa.</p>
            <div className="btns" style={{ marginTop: 20 }}>
              <a className="btn solid" href="mailto:rodrigoarcanjo690@gmail.com"><Icon name="mail" size={18} />Mandar e-mail</a>
            </div>
          </div>
          <div className="links">
            {items.map((c) => {
              const inner = (<><Icon name={c.icon} /><span><small>{c.label}</small><b><Value v={c.value} /></b></span></>);
              return c.href
                ? <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a>
                : <div key={c.label}>{inner}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
