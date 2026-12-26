import { site } from "../data/site";
import { ContactButton } from "./ContactButton";
export function Contacts() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container contact-layout">
        <h2 id="contact-title">
          Vamos falar do
          <br />
          seu negócio?
        </h2>
        <div>
          <p className="lead">
            Conte sua ideia. Vamos entender qual solução faz sentido para você.
          </p>
          <ContactButton label="Chamar no WhatsApp" />
          <a
            className="contact-instagram"
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Acompanhar no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
