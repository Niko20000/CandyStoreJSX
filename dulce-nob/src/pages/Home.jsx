import '../css/Home.css'

const featured = [
  { name: 'Bombones Surtidos',  emoji: '🍬', price: '$3.500', tag: '⭐ Favorito' },
  { name: 'Chocolates Premium', emoji: '🍫', price: '$5.200', tag: '🔥 Más vendido' },
  { name: 'Piruletas Gigantes', emoji: '🍭', price: '$2.800', tag: '✨ Nuevo' },
  { name: 'Cupcakes Mágicos',   emoji: '🧁', price: '$4.100', tag: '💖 Especial' },
]

export default function Home() {
  return (
    <div className="home">

      {/* Hero */}
      <section className="hero">
        <div className="hero-deco top-left">🍭</div>
        <div className="hero-deco top-right">🍬</div>
        <div className="hero-deco bot-left">🧁</div>
        <div className="hero-deco bot-right">🍪</div>

        <div className="hero-content">
          <p className="hero-sub">✨ Bienvenido a</p>
          <h1 className="hero-title">Dulce Nob</h1>
          <p className="hero-tagline">
            La pastelería más dulce del universo 🌸<br />
            Donde cada bocado es una aventura de sabor
          </p>
          <div className="hero-btns">
            <a href="/menu" className="btn-candy btn-hero">Ver Menú 🍬</a>
            <a href="/nosotros" className="btn-candy btn-hero-outline">Conócenos 💖</a>
          </div>
        </div>

        <div className="hero-logo-wrap">
          <div className="hero-logo-circle">
            <span>🍰</span>
          </div>
        </div>
      </section>

      {/* Banner strip */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {['🍭 Dulces Importados','🍫 Chocolates Finos','🍬 Gomitas Surtidas','🧁 Pasteles Artesanales','🍪 Galletas Caseras','🍩 Donas Glaseadas'].map((t,i) => (
            <span key={i}>{t} &nbsp;·&nbsp; </span>
          ))}
          {['🍭 Dulces Importados','🍫 Chocolates Finos','🍬 Gomitas Surtidas','🧁 Pasteles Artesanales','🍪 Galletas Caseras','🍩 Donas Glaseadas'].map((t,i) => (
            <span key={`b${i}`}>{t} &nbsp;·&nbsp; </span>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="featured">
        <h2 className="page-title featured-title">⭐ Recomendados del día</h2>
        <div className="featured-grid">
          {featured.map((item, i) => (
            <div className="feat-card candy-card" key={i}>
              <div className="feat-emoji">{item.emoji}</div>
              <span className="feat-tag">{item.tag}</span>
              <h3 className="feat-name">{item.name}</h3>
              <p className="feat-price">{item.price}</p>
              <button className="btn-candy feat-btn">Agregar 🛒</button>
            </div>
          ))}
        </div>
      </section>

      {/* Promo banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>🎉 ¡Oferta especial hoy!</h2>
          <p>Compra 3 y lleva 4 en todos los bombones</p>
          <a href="/menu" className="btn-candy">¡Aprovechar! 🍬</a>
        </div>
      </section>

      {/* Integrantes */}
      <section className="integrantes-section">
        <div className="integrantes-card candy-card">
          <h3 className="integ-title">👥 Integrantes</h3>
          <ul className="integ-list">
            <li>🌸 Mariana Bedoya</li>
            <li>🍬 Samuel Galvis</li>
            <li>🍭 Nikolas Martínez</li>
            <li>🧁 Ángel Naranjo</li>
          </ul>
        </div>
      </section>

    </div>
  )
}
