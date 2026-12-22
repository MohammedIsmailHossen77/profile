import { portfolioCopy } from "@/data/portfolio";
import ContactForm from "@/components/ContactForm";
export default function Contact() {
  return (
    <section className="section contact" id="contact" tabIndex={-1}>
      <div className="wrap contact-grid">
        <div>
          <div className="section-no">{portfolioCopy.contact1}</div>
          <h2>
            {portfolioCopy.contact2}
            <br />
            {portfolioCopy.contact3}
          </h2>
          <p>{portfolioCopy.contact4}</p>
          <div className="contact-links">
            <a href="mailto:mdiismail77@gmail.com">{portfolioCopy.contact5}</a>
            <a
              href="https://wa.me/8801617786341"
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolioCopy.contact6}
            </a>
            <a
              href="https://www.linkedin.com/in/mdiismail77"
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolioCopy.contact7}
            </a>
            <span>{portfolioCopy.contact8}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
