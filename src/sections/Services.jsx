import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/siteData';

export default function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading centered reveal">
          <span className="section-kicker">OUR SERVICES</span>
          <h2>A complete view of your financial <em>future.</em></h2>
          <p>Structured solutions built around goals, responsibilities and long-term objectives.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, title, text, icon: Icon }, index) => (
            <article className="service-card reveal" style={{ '--delay': `${index * 70}ms` }} key={number}>
              <div className="service-top">
                <span className="service-number">{number}</span>
                <div className="icon-box"><Icon size={24} strokeWidth={1.9} /></div>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button className="card-link" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Learn More <ArrowUpRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
