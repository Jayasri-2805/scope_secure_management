import { audiences } from '../data/siteData';

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="section audience-section">
      <div className="container">
        <div className="section-heading centered reveal">
          <span className="section-kicker">WHO WE SERVE</span>
          <h2>Financial planning for the life <em>you are building.</em></h2>
          <p>Different responsibilities. Different goals. One structured financial roadmap.</p>
        </div>
        <div className="audience-grid">
          {audiences.map(([title, text, Icon], index) => (
            <article className={`audience-card reveal audience-${index + 1}`} key={title}>
              <div className="audience-icon"><Icon size={27} /></div>
              <span className="audience-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
