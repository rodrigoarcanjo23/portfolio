import { profile } from './data';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Contact, Education, Experience, Sites, Skills, Stats, Strip } from './components/Sections';

export function App() {
  return (
    <>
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
