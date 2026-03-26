import { Workflow, Sparkles, Database } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: 'AI Systems',
    description: 'Custom LLMs and robust intelligent chatbots acting as specialized agents tailored directly to your operational bottlenecks.',
    icon: <Sparkles size={40} className="service-icon" />
  },
  {
    title: 'Workflow Automation',
    description: 'Autonomous pipelines connecting your CRMs and communication channels to instantly save hundreds of manual hours every month.',
    icon: <Workflow size={40} className="service-icon" />
  },
  {
    title: 'Data Applications',
    description: 'Fast, secure, and intuitive web dashboards engineered to visualize complex JSON/XML extractions perfectly.',
    icon: <Database size={40} className="service-icon" />
  }
];

export default function Services() {
  return (
    <section id="services" className="service-section section">
      <div className="container">
        
        <div className="service-header-wrapper">
          <h2 className="section-title">Value Delivered.</h2>
        </div>
        
        <div className="service-brutalist-grid">
          {services.map((service, idx) => (
            <div className="service-brutalist-card" key={idx}>
              <div className="card-top">
                {service.icon}
                <div className="card-number">/ 0{idx + 1}</div>
              </div>
              <h3 className="brutal-title">{service.title}</h3>
              <p className="brutal-desc">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
