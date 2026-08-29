import { ArrowRight } from 'lucide-react';
import { process } from '../data/siteData';

export default function Approach() {
  return (
    <section id="approach" className="section approach-section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-kicker">OUR APPROACH</span>
          <h2>A clear process for a more confident <em>financial future.</em></h2>
          <p>
            We believe effective financial planning should be structured, transparent and aligned
            with your real-life goals.
          </p>
        </div>
        <div className="process-grid">
          {process.map(([number, title, text], index) => (
            <article className="process-card reveal" key={number}>
              <div className="process-line">
                <span>{number}</span>
                {index < process.length - 1 && <ArrowRight size={16} />}
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
