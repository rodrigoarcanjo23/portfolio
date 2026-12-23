import { caseBySlug } from './cases';
import { profile } from './data';
import { CaseStudy } from './components/CaseStudy';
import { DesignPage } from './components/DesignPage';
import { Boot } from './components/Boot';
import { NotFound } from './components/NotFound';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Contact, Education, Experience, Sites, Skills, Stats, Strip } from './components/Sections';

export function App() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const c = slug ? caseBySlug(slug) : undefined;
  if (c) return <CaseStudy c={c} />;
  if (slug === 'design') return <DesignPage />;
  if (slug) return <NotFound path={slug} />;
  return (
    <>
      <Boot />
      <Nav />
      <Hero />
      <Strip />
      <Stats />
      <Projects />
      <Sites />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <footer>{'</>'} feito por {profile.name} com React, TypeScript e Vite · {profile.city}</footer>
    </>
  );
}
