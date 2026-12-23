import { profile } from '../data';
import { HeroArt } from './HeroArt';

export function Hero() {
  return (
    <header className="band hero">
      <div className="wrap">
        <div>
          <h1>{profile.headline}</h1>
          <p className="lead">{profile.bio}</p>
          <ul className="tags">
            {profile.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="btns">
            <a className="btn p" href="#projetos">Ver os projetos</a>
            <a className="btn" href="#contato">Falar comigo</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
