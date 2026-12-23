import { profile } from './data';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Contact, Education, Experience, Sites, Skills, Stats } from './components/Sections';

export function App() {
  return (
    <>
      <Nav name={profile.name} />
      <Hero />
      <Stats />
      <Projects />
      <Sites />
      <Experience />
      <Education />
      <Skills />
      <Contact />
      <footer>{profile.name} · {profile.role} · {profile.city}</footer>
    </>
  );
}
