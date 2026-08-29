import logo from '../assets/secure-scope-logo.jpeg';

const serviceLinks = [
  'Wealth Creation', 'Protection', 'Health', 'Retirement', "Children's Future",
  'Tax Planning', 'Portfolio Review', 'Goal-Based Planning', 'Legacy Planning', 'Business Solutions'
];

export default function Footer() {
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="Secure Scope Wealth Management logo" />
          <h3>Secure Scope Wealth Management</h3>
          <p className="footer-tagline">One Financial Life. One Clear Roadmap.</p>
          <p>Helping individuals, families and business owners make purposeful financial decisions through structured financial planning.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            {[
              ['home','Home'], ['about','About Us'], ['services','Services'],
              ['approach','Our Approach'], ['why-secure-scope','Why Secure Scope'],
              ['who-we-serve','Who We Serve'], ['resources','Resources'], ['contact','Contact']
            ].map(([id,label]) => <button key={id} onClick={() => jump(id)}>{label}</button>)}
          </div>
        </div>

        <div>
          <h4>Services</h4>
          <div className="footer-links">
            {serviceLinks.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>

        <div>
          <h4>Resources</h4>
          <div className="footer-links">
            <span>Investment Planning</span>
            <span>Retirement Planning</span>
            <span>Insurance & Protection</span>
            <span>Tax Planning</span>
            <span>Wealth Management</span>
            <span>Market & Financial Insights</span>
            <span>FAQs</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Secure Scope Wealth Management</span>
        <div>
          <span>Privacy Policy</span>
          <span>Terms & Conditions</span>
          <span>Disclaimer</span>
        </div>
      </div>
    </footer>
  );
}
