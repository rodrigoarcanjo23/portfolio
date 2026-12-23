import { useEffect } from 'react';
import { profile } from '../data';
import { designWork, packaging, posts } from '../design';
import { Icon } from './Icon';
import { Route } from './Route';

export function DesignPage() {
  useEffect(() => {
    document.title = `Design de embalagens · ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="case">
      <nav aria-label="Navegação">
        <div className="wrap">
          <a className="logo" href="/">&lt;Rodrigo<span>Arcanjo</span> /&gt;</a>
          <a className="btn" href="/#sites" style={{ minHeight: 40, padding: '0 16px' }}><span className="flip"><Icon name="arrow" size={18} /></span>Voltar ao portfólio</a>
        </div>
      </nav>

      <header className="wrap case-hero">
        <Route path="/design" />
        <h1>Embalagens Munila</h1>
        <p className="case-tag">Da prateleira ao Instagram</p>
        <p className="lead">Sou o responsável pelas artes das embalagens e dos materiais de divulgação da Munila, marca de produtos infantis, de banho e de lupas de leitura. Aqui estão algumas linhas e campanhas da marca.</p>
        <div className="btns">
          <a className="btn" href="https://www.instagram.com/munila_oficial/" target="_blank" rel="noreferrer">Instagram da Munila <Icon name="external" size={16} /></a>
          <a className="btn" href="https://munila.com.br/produtos/" target="_blank" rel="noreferrer">Produtos no site <Icon name="external" size={16} /></a>
        </div>
      </header>

      <section className="wrap band" style={{ paddingBottom: 0 }}>
        <div className="grid4">
          {designWork.map((w) => <div key={w.title} className="card tile"><h4>{w.title}</h4><p>{w.text}</p></div>)}
        </div>
      </section>

      <section className="wrap band">
        <p className="eyebrow">// embalagens</p>
        <h2>Linhas de produtos</h2>
        {packaging.map((l) => (
          <div key={l.line} className="area">
            <h3>{l.line}</h3>
            <div className="pack-grid">
              {l.items.map((i) => (
                <figure key={i.name} className="pack">
                  <div className="pack-img"><img src={i.src} alt={`Embalagem ${i.name}, da Munila`} loading="lazy" /></div>
                  <figcaption>{i.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
        <p className="credit">Fotos de produto publicadas no site da Munila.</p>
      </section>

      <section className="wrap band" style={{ paddingTop: 0 }}>
        <p className="eyebrow">// campanhas</p>
        <h2>Posts no Instagram</h2>
        <div className="ig-grid">
          {posts.map((id) => (
            <iframe key={id} className="ig" src={`https://www.instagram.com/p/${id}/embed/`} title="Post da Munila no Instagram" loading="lazy" allowTransparency scrolling="no" />
          ))}
        </div>
      </section>

      <footer>{'</>'} feito por {profile.name} com React, TypeScript e Vite · {profile.city}</footer>
    </main>
  );
}
