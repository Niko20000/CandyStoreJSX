import '../css/Licencias.css'

const licencias = [
  {
    icon: '🏪',
    title: 'Licencia Comercial',
    number: 'LC-2022-0847',
    emisor: 'Cámara de Comercio',
    vigencia: 'Dic 2026',
    estado: 'Activa',
  },
  {
    icon: '🍬',
    title: 'Permiso Sanitario',
    number: 'PS-INVIMA-30291',
    emisor: 'INVIMA Colombia',
    vigencia: 'Jun 2025',
    estado: 'Activa',
  },
  {
    icon: '🌍',
    title: 'Licencia Importación',
    number: 'IMP-DIAN-5512',
    emisor: 'DIAN Colombia',
    vigencia: 'Mar 2026',
    estado: 'Activa',
  },
  {
    icon: '🧁',
    title: 'Certificado Calidad',
    number: 'CC-ISO-2201-DN',
    emisor: 'Bureau Veritas',
    vigencia: 'Ene 2026',
    estado: 'En renovación',
  },
]

const faqs = [
  {
    q: '¿Puedo revender productos Dulce Nob?',
    a: 'Sí, contamos con planes de distribución mayorista. Contáctanos para más información.',
  },
  {
    q: '¿Sus productos están certificados para exportar?',
    a: 'Actualmente operamos en Colombia. Estamos en proceso de certificación internacional.',
  },
  {
    q: '¿Cómo verifico la autenticidad de un producto?',
    a: 'Todos nuestros empaques incluyen un código QR verificable en nuestra web.',
  },
]

export default function Licencias() {
  return (
    <div className="licencias-page">

      {/* Hero */}
      <section className="lic-hero">
        <h1 className="page-title lic-title">📜 Licencias & Certificaciones</h1>
        <p>Transparencia y legalidad en cada dulce que ofrecemos 🍭</p>
      </section>

      {/* Cards de licencias */}
      <section className="lic-section">
        <h2 className="page-title section-title-lic">Nuestras Licencias Vigentes</h2>
        <div className="lic-grid">
          {licencias.map((lic, i) => (
            <div className="lic-card candy-card" key={i}>
              <div className="lic-icon">{lic.icon}</div>
              <div className="lic-info">
                <h3>{lic.title}</h3>
                <p className="lic-number">N°: <strong>{lic.number}</strong></p>
                <p className="lic-emisor">Emitida por: {lic.emisor}</p>
                <div className="lic-footer">
                  <span className="lic-vigencia">📅 Vigente hasta: {lic.vigencia}</span>
                  <span className={`lic-badge ${lic.estado === 'Activa' ? 'badge-active' : 'badge-renewal'}`}>
                    {lic.estado === 'Activa' ? '✅' : '🔄'} {lic.estado}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <h2 className="page-title section-title-lic">❓ Preguntas Frecuentes</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details className="faq-item candy-card" key={i}>
              <summary className="faq-q">{faq.q}</summary>
              <p className="faq-a">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="lic-cta candy-card">
        <span>📧</span>
        <div>
          <h3>¿Tienes dudas sobre nuestras licencias?</h3>
          <p>Escríbenos a <strong>legal@dulcenob.co</strong></p>
        </div>
        <button className="btn-candy">Contactar</button>
      </div>

    </div>
  )
}
