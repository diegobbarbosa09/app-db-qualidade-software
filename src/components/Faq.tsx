export function Faq() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <h2 id="faq-title">Antes de começar</h2>
        <div className="faq-list">
          <details>
            <summary>Vocês atendem negócios de qualquer cidade?</summary>
            <p>
              Sim. O atendimento é remoto para pequenos empreendimentos de todo
              o Brasil.
            </p>
          </details>
          <details>
            <summary>O site terá a identidade do meu negócio?</summary>
            <p>
              Essa é a proposta: criar uma solução com a cara do seu
              empreendimento, considerando sua identidade e suas necessidades.
            </p>
          </details>
          <details>
            <summary>Como solicitar um orçamento?</summary>
            <p>
              Conte pelo WhatsApp o que você faz e o que precisa melhorar. O
              escopo, o valor e o prazo precisam ser combinados para cada
              projeto.
            </p>
          </details>
          <details>
            <summary>Todos os projetos do portfólio estão em uso?</summary>
            <p>
              Não. VERO Assistência está em uso por um cliente. Os demais são
              projetos autorais para empreendimentos existentes, incluindo um
              protótipo para salões e barbearias.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
