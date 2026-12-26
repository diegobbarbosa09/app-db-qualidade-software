import { useEffect } from "react";
import { useAnimate } from "motion/react-mini";
import { ContactButton } from "./ContactButton";
export function Hero() {
  const [visual, animate] = useAnimate<HTMLElement>();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !visual.current) return;
    const playback = animate(
      visual.current,
      { y: [20, 0], opacity: [0.85, 1] },
      { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    );
    const finish = () => {
      if (preference.matches) playback.complete();
    };
    preference.addEventListener("change", finish);
    return () => {
      preference.removeEventListener("change", finish);
      playback.stop();
    };
  }, [animate, visual]);
  return (
    <section id="about" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">Seu negócio merece um site próprio.</h1>
          <p className="lead">
            Sites e soluções digitais com a identidade do seu negócio.
          </p>
          <div className="hero-actions">
            <ContactButton label="Conversar sobre meu projeto" />
            <a className="text-link" href="#projects">
              Conhecer os trabalhos
            </a>
          </div>
        </div>
        <figure className="hero-work" ref={visual}>
          <img
            src="/sr-bolsas.png"
            width="1919"
            height="1062"
            alt="Site do projeto SR Bolsas Femininas, com apresentação da loja e catálogo de produtos"
          />
          <figcaption>
            <span>SR Bolsas Femininas</span>
            <span>Um catálogo com identidade própria</span>
          </figcaption>
        </figure>
      </div>
      <div className="container hero-bottom">
        <p>Do comércio do bairro a quem está começando.</p>
        <p>Atendimento remoto em todo o Brasil.</p>
      </div>
    </section>
  );
}
