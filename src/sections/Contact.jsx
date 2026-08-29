import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <span className="section-kicker">CONTACT US</span>
            <h2>Let’s build your financial <em>roadmap.</em></h2>
            <p>Your financial goals deserve a clear strategy.</p>
            <p>
              Whether you are looking to build wealth, protect your family, plan for retirement,
              review your existing portfolio or prepare for the next generation, we’re here to help
              you take the next step.
            </p>

            <div className="contact-highlights">
              <div><ShieldCheck size={19} /><span>Structured financial planning</span></div>
              <div><MessageCircle size={19} /><span>Purposeful conversations</span></div>
              <div><Mail size={19} /><span>Clear next steps</span></div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <div className="form-header">
              <span>REQUEST A CONSULTATION</span>
              <small>Static website form — ready to connect to a backend later.</small>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-grid">
                <label>Name<input type="text" placeholder="Your name" /></label>
                <label>Mobile Number<input type="tel" placeholder="Your mobile number" /></label>
                <label>Email Address<input type="email" placeholder="you@example.com" /></label>
                <label>I’m Interested In
                  <select defaultValue="">
                    <option value="" disabled>Select an area</option>
                    <option>Wealth Creation</option>
                    <option>Protection Planning</option>
                    <option>Retirement Planning</option>
                    <option>Children’s Future</option>
                    <option>Portfolio Review</option>
                    <option>Tax Planning</option>
                    <option>Estate & Legacy Planning</option>
                    <option>Business Solutions</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <label>Message<textarea rows="5" placeholder="Tell us what you would like to plan for..." /></label>
              <button type="button" className="gold-button">Request a Consultation <ArrowUpRight size={18} /></button>
            </form>
          </div>
        </div>

        <div className="final-cta reveal">
          <span>YOUR FINANCIAL FUTURE DESERVES A CLEAR PLAN.</span>
          <h3>Let’s understand where you are today and build a roadmap for where you want to be tomorrow.</h3>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to the roadmap <ArrowUpRight size={17} /></button>
        </div>
      </div>
    </section>
  );
}
