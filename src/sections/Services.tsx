import { services, type ServiceIcon } from '../data/services'
import { whatsappHref } from '../data/contact'

function ServiceIllustration({ kind }: { kind: ServiceIcon }) {
  const isFreezer = kind.startsWith('freezer')
  const isRepair = kind.endsWith('repair')

  return (
    <svg className="service-illustration" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="15" y="7" width="34" height="50" rx="5" />
      <path d={isFreezer ? 'M15 25h34' : 'M15 29h34'} />
      <path d={isFreezer ? 'M42 13v7m0 11v20' : 'M42 13v10m0 10v20'} />
      {isRepair ? (
        <path className="service-mark" d="M44 40a8 8 0 0 1-10 9L22 61l-6-6 12-12a8 8 0 0 1 9-10l-5 5 5 5 7-3Z" />
      ) : (
        <path className="service-mark" d="M32 12v12m-5-9 10 6m0-6-10 6m5 9v11m-5-8 10 6m0-6-10 6" />
      )}
      <path className="service-base" d="M20 57v3m24-3v3" />
    </svg>
  )
}

export default function Services() {
  return (
    <section className="services-section" id="servicios" aria-labelledby="services-title">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Servicios</p>
          <h2 id="services-title">Soluciones para tus equipos de refrigeración.</h2>
          <p>Atención especializada para neveras y congeladores, con servicio a domicilio en Pereira.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className={`service-icon service-icon-${index + 1}`}>
                <ServiceIllustration kind={service.icon} />
              </div>
              <span className="service-number">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  className="service-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por WhatsApp sobre ${service.title}`}
                >
                  Consultar por WhatsApp <span aria-hidden="true">→</span>
                </a>
              ) : (
                <span className="service-link service-link-disabled" aria-disabled="true">
                  WhatsApp pendiente de configurar
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
