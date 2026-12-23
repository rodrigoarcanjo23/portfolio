import { useEffect, useState } from 'react';
import { codeCard, contact, profile } from '../data';
import { Icon } from './Icon';
import { Route } from './Route';

// Escreve e apaga os papéis, um de cada vez. Com "reduzir movimento" ativado, mostra só o primeiro.
function useTyping(words: string[]) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0;
    let n = words[0].length;
    let deleting = false;
    let pause = 20;
    const id = window.setInterval(() => {
      if (pause > 0) { pause -= 1; return; }
      n += deleting ? -1 : 1;
      if (!deleting && n >= words[w].length) { deleting = true; pause = 20; }
      if (deleting && n <= 0) { deleting = false; w = (w + 1) % words.length; pause = 4; }
      setText(words[w].slice(0, Math.max(0, n)));
    }, 70);
    return () => window.clearInterval(id);
  }, [words]);
  return text;
}

export function Hero() {
  const role = useTyping(profile.roles);
  const social = contact.filter((c) => c.href);
  return (
    <header className="band hero" id="topo">
      <div className="wrap">
        <div>
          <div className="hero-top"><Route n="01" path="/rodrigo-arcanjo" status="200 OK" /><span className="pill"><i />{profile.available}</span></div>
          <h1><small>{profile.greeting}</small><span className="grad">{profile.name}</span></h1>
          <p className="role" aria-label={profile.roles.join(', ')}>{role}</p>
          <p className="lead">{profile.bio}</p>
          <div className="btns">
            <a className="btn solid" href="#projetos">Ver projetos <Icon name="arrow" size={18} /></a>
            <a className="btn" href="#contato">Falar comigo</a>
          </div>
          <div className="socials">
            {social.map((s) => (
              <a key={s.label} className="icon-btn" href={s.href} aria-label={s.label} target={s.href!.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
        <div className="photo-wrap">
          <span className="orb a">&lt;React /&gt;</span>
          <div className="photo"><img src={profile.photo} alt={`Foto de ${profile.name}`} width={640} height={800} /></div>
          <div className="float code" aria-hidden="true">
            <div className="bar"><i /><i /><i /></div>
            {codeCard.map((l, n) => <div key={n}><span className="k">{l.k}</span><span className="v">{l.v}</span></div>)}
          </div>
          <div className="float badge">
            <strong>150+</strong>
            <span>endpoints na API<br />do ViaPro ERP</span>
          </div>
          <span className="orb b">Node.js · Java</span>
        </div>
      </div>
    </header>
  );
}
