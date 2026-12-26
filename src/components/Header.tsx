export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#"
          aria-label="DB Qualidade de Software, início"
        >
          <img src="/logo.png" width="44" height="44" alt="" />
          <span>
            DB <span className="brand-description">Qualidade de Software</span>
          </span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#projects">Projetos</a>
          <a href="#services">Soluções</a>
          <a className="nav-contact" href="#contact">
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
