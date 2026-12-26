export function About() {
  return (
    <section className="about-section" aria-labelledby="about-title">
      <div className="container about-layout">
        <h2 id="about-title">
          Com a sua cara.
          <br />
          Pensado para a sua rotina.
        </h2>
        <div>
          <p className="lead">
            A DB Qualidade de Software cria sites e soluções a partir das
            necessidades de cada pequeno empreendimento.
          </p>
          <details className="about-details">
            <summary>O que orienta nosso trabalho</summary>
            <dl>
              <div>
                <dt>Missão</dt>
                <dd>
                  Capacitar pequenas empresas com plataformas digitais seguras,
                  rápidas e eficientes.
                </dd>
              </div>
              <div>
                <dt>Visão</dt>
                <dd>
                  Conectar empresas a seus clientes por meio da presença
                  digital.
                </dd>
              </div>
              <div>
                <dt>Valores</dt>
                <dd>Qualidade, inovação e satisfação do cliente.</dd>
              </div>
              <div>
                <dt>Diferenciais</dt>
                <dd>
                  Atendimento personalizado, soluções criativas e compromisso
                  com os prazos acordados.
                </dd>
              </div>
            </dl>
          </details>
        </div>
      </div>
    </section>
  );
}
