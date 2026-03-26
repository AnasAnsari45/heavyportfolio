import ParticleBackground from './components/ParticleBackground';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Projects from './sections/Projects';
import TechStack from './sections/TechStack';
import Contact from './sections/Contact';
import './index.css';

function App() {
  return (
    <div className="app">
      <ParticleBackground />
      
      {/* V2 Redesign: Abstract blue/cyan vignette glow (Darpan Jain style) */}
      <div className="vignette-glow"></div>

      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <Contact />
      </main>
    </div>
  );
}

export default App;
