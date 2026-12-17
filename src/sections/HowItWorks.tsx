const steps = [
  { number: '01', title: 'Nos contactas', description: 'Cuéntanos por teléfono o WhatsApp qué le ocurre a tu nevera o congelador.' },
  { number: '02', title: 'Coordinamos la visita', description: 'Conversamos contigo para entender el caso y acordar día y hora.' },
  { number: '03', title: 'Confirmamos contigo', description: 'Te confirmamos directamente por el canal de contacto.' },
  { number: '04', title: 'Visita a domicilio', description: 'Si se confirma, el técnico se desplaza hasta tu domicilio en Pereira.' },
  { number: '05', title: 'Revisión y decisión', description: 'Se revisa el equipo y se informa el daño y el precio. La reparación se realiza si estás de acuerdo.' },
]

export default function HowItWorks() {
  return (
    <section className="process-section" id="proceso" aria-labelledby="process-title">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Cómo funciona el servicio</p>
          <h2 id="process-title">Así coordinamos la atención.</h2>
          <p>Un proceso sencillo, desde el primer contacto hasta decidir qué hacer con el equipo.</p>
        </div>
        <ol className="process-grid">
          {steps.map((step) => (
            <li className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <span className="process-connector" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
