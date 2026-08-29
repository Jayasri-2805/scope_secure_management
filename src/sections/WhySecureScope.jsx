import { ShieldCheck } from 'lucide-react';
import { differentiators } from '../data/siteData';

export default function WhySecureScope() {
  return (
    <section id="why-secure-scope" className="section why-section">
      <div className="container">
        <div className="why-layout">
          <div className="why-visual reveal">
            <div className="rotating-ring ring-one" />
            <div className="rotating-ring ring-two" />
            <div className="why-core">
              <ShieldCheck size={45} />
              <span>YOUR TRUST</span>
              <strong>OUR<br />RESPONSIBILITY</strong>
            </div>
          </div>
          <div className="why-content">
            <div className="section-heading reveal">
              <span className="section-kicker">WHY SECURE SCOPE</span>
              <h2>Your trust. <em>Our responsibility.</em></h2>
            </div>
            <div className="difference-grid">
              {differentiators.map(([title, text], index) => (
                <article className="difference-card reveal" key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
