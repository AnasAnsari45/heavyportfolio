import { Typewriter } from 'react-simple-typewriter';
import { Mail, ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero-section section">
      <div className="container hero-container">
        
        {/* Intro Tagline */}
        <p className="hero-badge">AI AUTOMATION ENGINEER</p>
        
        {/* Massive "Sawad" Style Typography & "Mitchell Sparrow" Centering */}
        <h1 className="huge-title hero-title">
          <span style={{ whiteSpace: 'nowrap' }}>Hi, I'm Anas.</span>
          <span className="typewriter-container">
            <Typewriter
              words={[
                'Reduce your manual operations by 80%.',
                'Automate systems & cut operational costs.',
                'Improve lead conversion with intelligent AI systems.'
              ]}
              loop={0} // loops infinitely
              cursor
              cursorStyle='_'
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </span>
        </h1>
        
        {/* Supporting Copy */}
        <p className="hero-subtitle">
          I design, architect, and deploy intelligent workflows that turn chaotic processes into scalable systems. No fluff, just measurable ROI.
        </p>
        
        {/* Minimalist Action Buttons */}
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Impact <ArrowRight size={18} />
          </a>
          <a href="mailto:anasjawed45@gmail.com" className="btn btn-outline">
            <Mail size={18} /> Get in Touch
          </a>
        </div>
        
      </div>
    </section>
  );
}
