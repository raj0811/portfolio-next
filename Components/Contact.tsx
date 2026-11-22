const email = "rpbarmaiya@gmail.com";

export default function Contact() {
  return <section id="contact" className="section contact-section"><div className="wrap contact-wrap"><h2>Contact</h2><p className="lead">Open to conversations about backend, payments, and e-commerce engineering.</p>
    <a className="contact-row" href={`mailto:${email}`}><span>Email</span>{email}</a>
    <a className="contact-row" href="tel:+917000061754"><span>Phone</span>+91 70000 61754</a>
    <div className="contact-row"><span>Location</span>Mumbai, Maharashtra</div>
    <a className="contact-row" href="https://www.linkedin.com/in/raj-barmaiya-40885221b/" target="_blank" rel="noreferrer"><span>LinkedIn</span>linkedin.com/in/raj-barmaiya-40885221b</a>
    <a className="contact-row" href="https://github.com/raj0811" target="_blank" rel="noreferrer"><span>GitHub</span>github.com/raj0811</a>
  </div></section>;
}
