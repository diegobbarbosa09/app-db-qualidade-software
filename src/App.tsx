import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Faq } from "./components/Faq";
import { Contacts } from "./components/Contacts";
export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Services />
        <About />
        <Faq />
        <Contacts />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>DB Qualidade de Software</p>
          <p>Sites e soluções para pequenos negócios em todo o Brasil.</p>
          <small>
            © {new Date().getFullYear()} DB Qualidade de Software. Todos os
            direitos reservados.
          </small>
        </div>
      </footer>
    </>
  );
}
export default App;
