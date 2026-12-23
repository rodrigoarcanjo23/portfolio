import { contact, education, experience, sites, skills, stats } from '../data';
import { Chips } from './Chips';
import { Value } from './Value';

export function Stats() {
  return (
    <section className="band" aria-label="Números">
      <div className="wrap">
        <div className="stats">
          {stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}

export function Sites() {
  return (
    <section id="sites" className="band">
      <div className="wrap">
        <h2>Sites e design</h2>
        <p>Além dos sistemas, desenvolvo sites institucionais e e-commerces, e crio identidade visual e embalagens.</p>
        <div className="skills">
          {sites.map((s) => (
            <section key={s.title}>
              <h3>{s.href ? <a href={s.href} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</h3>
              <p>{s.text} {s.fill && <span className="fill">{s.fill}</span>}</p>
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
    <section id="experiencia" className="band">
      <div className="wrap">
        <h2>Experiência</h2>
        <ol className="time">
          {experience.map((e) => (
            <li key={e.title} className={e.now ? 'now' : undefined}>
              <b><Value v={e.period} /></b>
              <span><strong>{e.title}</strong> {e.text.map((t, i) => <Value key={i} v={t} />)}</span>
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
        <h2>Formação</h2>
        <div className="skills">
          <section>
            <h3>Acadêmica</h3>
            {education.academic.map((a) => (
              <p key={a.title}><b>{a.title}</b><br /><Value v={a.detail} /></p>
            ))}
          </section>
          <section>
            <h3>Back-end na Alura</h3>
            <ul className="list">{education.backend.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
          <section>
            <h3>Front-end na Alura</h3>
            <ul className="list">{education.frontend.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
        </div>
        <p style={{ marginTop: 16, fontSize: 14, color: 'var(--soft)' }}>São 11 trilhas concluídas na Alura entre 2022 e 2026.</p>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="habilidades" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>O que eu sei fazer</h2>
        <div className="skills">
          {skills.map((g) => (
            <section key={g.title}><h3>{g.title}</h3><Chips items={g.items} /></section>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="band deep contact">
      <div className="wrap">
        <div>
          <h2>Vamos conversar</h2>
          <p style={{ color: 'var(--soft)' }}>
            Estou disponível para uma vaga de desenvolvedor, presencial em Fortaleza ou remota. Posso mostrar os sistemas funcionando numa conversa.
          </p>
        </div>
        <div className="links">
          {contact.map((c) => (
            <div key={c.label}>
              <b>{c.label}</b>
              {c.href && typeof c.value === 'string'
                ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
                : <Value v={c.value} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
