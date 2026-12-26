export function Services() {
  return (
    <section
      id="services"
      className="services-section"
      aria-labelledby="services-title"
    >
      <div className="container services-layout">
        <h2 id="services-title">O que o seu negócio precisa hoje?</h2>
        <dl className="service-list">
          <div>
            <dt>Um site para se apresentar</dt>
            <dd>
              Mostre seus serviços, sua identidade e facilite o primeiro
              contato.
            </dd>
          </div>
          <div>
            <dt>Um catálogo para vender</dt>
            <dd>
              Organize produtos e aproxime o cliente do pedido pelo WhatsApp.
            </dd>
          </div>
          <div>
            <dt>Uma solução para a rotina</dt>
            <dd>
              Vamos entender as necessidades de agendamento ou gestão do seu
              empreendimento.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
