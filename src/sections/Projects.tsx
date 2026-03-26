import { ArrowUpRight } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'Voice-to-Action AI Platform',
    category: 'INTEGRATION ARCHITECTURE',
    description: 'Custom AI infrastructure converting unstructured verbal notes directly into synchronized CRM and Google Sheet records securely in real-time.',
    tags: ['Whisper', 'Python', 'Firebase', 'Make']
  },
  {
    title: 'Automated Support AI',
    category: 'MACHINE LEARNING',
    description: 'Context-aware LLM chatbot engineered to absorb complex user queries and cut manual ticket response volumes drastically.',
    tags: ['Hugging Face', 'FastAPI', 'RAG', 'Python']
  },
  {
    title: 'Logistics Data Pipeline',
    category: 'FULL-STACK DATA',
    description: 'High-performance parsing system translating legacy XML APIs into structured, highly-interactive modern dashboards.',
    tags: ['C#', 'ASP.NET', 'JavaScript']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        
        <h2 className="section-title">Case Studies.</h2>
        
        <div className="projects-list">
          {projects.map((proj, idx) => (
            <div className="project-row" key={idx}>
              <div className="project-info">
                <p className="project-category">{proj.category}</p>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tags">
                  {proj.tags.map((tag, tIdx) => (
                    <span className="brutal-tag" key={tIdx}>{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="project-action">
                <button className="icon-btn">
                  <ArrowUpRight size={32} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
