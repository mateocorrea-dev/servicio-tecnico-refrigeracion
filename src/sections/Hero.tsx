import ContactActions from '../components/ContactActions'

export default function Hero() {
  return (
    <section className="hero page-shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Servicio a domicilio en Pereira</p>
        <h1 id="hero-title">Tu nevera en buenas manos.</h1>
        <p className="hero-description">
          Reparación y mantenimiento de neveras y congeladores, con atención directamente en tu hogar.
        </p>
        <ContactActions className="hero-actions" />
        <div className="hero-note">
          <span className="hero-note-icon" aria-hidden="true">✓</span>
          <span>Atención clara y coordinada contigo</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Ilustración de una nevera" role="img">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-label label-top"><span className="label-icon">⌂</span><span><strong>A domicilio</strong><small>En Pereira</small></span></div>
        <svg className="fridge-art" viewBox="0 0 360 430" aria-hidden="true">
          <defs>
            <linearGradient id="fridgeBody" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dce9e8" />
            </linearGradient>
            <linearGradient id="fridgeSide" x1="0" x2="1">
              <stop stopColor="#c8d9d8" />
              <stop offset="1" stopColor="#a9bfbe" />
            </linearGradient>
          </defs>
          <ellipse cx="180" cy="396" rx="114" ry="17" fill="#0a4d50" opacity=".22" />
          <path d="M91 57a19 19 0 0 1 19-19h141a19 19 0 0 1 19 19v302H91V57Z" fill="url(#fridgeBody)" />
          <path d="M270 58h14a13 13 0 0 1 13 13v278h-27V58Z" fill="url(#fridgeSide)" />
          <path d="M91 207h179v152H91z" fill="#f8fbfa" />
          <path d="M91 207h179" stroke="#bdcfce" strokeWidth="3" />
          <path d="M236 84v89M236 229v105" stroke="#9bb2b2" strokeWidth="7" strokeLinecap="round" />
          <path d="M116 57h128" stroke="#e8f0ef" strokeWidth="3" />
          <path d="M107 361h156" stroke="#97aeac" strokeWidth="6" strokeLinecap="round" />
          <path d="M111 359v21m144-21v21" stroke="#345d5f" strokeWidth="8" strokeLinecap="round" />
          <circle cx="151" cy="129" r="27" fill="#e5f3f1" />
          <path d="M151 113v32m-14-24 28 16m0-16-28 16m14-32-8 14m8-14 8 14m-8 18-8 14m8-14 8 14" stroke="#13878a" strokeWidth="3" strokeLinecap="round" />
          <path d="M130 262c13-16 27-16 41 0 15 17 29 17 43 0" fill="none" stroke="#d9e8e6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="129" cy="293" r="4" fill="#b6cdcb" /><circle cx="215" cy="293" r="4" fill="#b6cdcb" />
        </svg>
        <div className="visual-label label-bottom"><span className="label-icon snowflake">❄</span><span><strong>Neveras y congeladores</strong><small>Reparación · Mantenimiento</small></span></div>
        <span className="visual-spark spark-one" aria-hidden="true">✳</span>
        <span className="visual-spark spark-two" aria-hidden="true">✦</span>
      </div>
    </section>
  )
}
