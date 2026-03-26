import './TechStack.css';

const techGroups = [
  { title: 'CORE AI / ML', skills: ['LLMs', 'NLP', 'Hugging Face', 'RAG', 'Prompt Eng'] },
  { title: 'LANGUAGES & DATA', skills: ['Python', 'JavaScript', 'SQL', 'Pandas', 'NumPy'] },
  { title: 'BACKEND & WEB', skills: ['FastAPI', 'Flask', 'Node.js', 'React', 'HTML/CSS'] },
  { title: 'PLATFORMS & OPS', skills: ['Docker', 'Git', 'Firebase', 'Supabase', 'MongoDB'] },
  { title: 'AUTOMATION', skills: ['Make', 'Zapier', 'Web Scraping', 'API Integration'] }
];

export default function TechStack() {
  return (
    <section className="tech-section section">
      <div className="container">
        <h2 className="section-title">The Stack.</h2>
        
        <div className="tech-columns">
          {techGroups.map((group, idx) => (
            <div className="tech-col" key={idx}>
              <h4 className="tech-col-title">{group.title}</h4>
              <ul className="tech-list">
                {group.skills.map((skill, sIdx) => (
                  <li key={sIdx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
