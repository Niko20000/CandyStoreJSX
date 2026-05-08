import '../css/Nosotros.css'

const team = [
  { name: 'Mariana Bedoya',   role: 'Fundadora & CEO',        emoji: '👑', color: '#fce7f3' },
  { name: 'Samuel Galvis',    role: 'Maestro Chocolatero',    emoji: '🍫', color: '#fdf4ff' },
  { name: 'Nikolas Martínez', role: 'Chef Pastelero',         emoji: '🧁', color: '#fff7ed' },
  { name: 'Ángel Naranjo',    role: 'Director de Diseño',     emoji: '🎨', color: '#f0fdf4' },
]

const valores = [
  { icon: '💖', title: 'Amor',       desc: 'Cada dulce está hecho con amor y dedicación.' },
  { icon: '✨', title: 'Calidad',    desc: 'Solo los mejores ingredientes llegan a nuestros productos.' },
  { icon: '🌸', title: 'Creatividad',desc: 'Diseñamos experiencias únicas en cada sabor.' },
  { icon: '🤝', title: 'Confianza',  desc: 'Construimos relaciones duraderas con nuestros clientes.' },
]

export default function Nosotros() {
  return (
    <div className="nosotros-page">

      {/* Hero */}
      <section className="nos-hero">
        <div className="nos-circles">
          <span className="circle c1" />
          <span className="circle c2" />
          <span className="circle c3" />
        </div>
        <div className="nos-hero-content">
          <h1 className="page-title nos-title">💖 Nosotros</h1>
          <p className="nos-sub">
            Somos una dulcería artesanal apasionada por crear momentos dulces y memorables
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="historia">
        <div className="historia-card candy-card">
          <div className="historia-emoji">🏪</div>
          <div>
            <h2>Nuestra Historia</h2>
            <p>
              Dulce Nob nació de un sueño compartido: llevar alegría y dulzura a cada rincón.
              Desde 2022, hemos elaborado cientos de productos artesanales con los mejores
              ingredientes nacionales e importados. Cada receta es un viaje de sabores que
              te transportará a tu infancia. 🍭
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="valores">
        <h2 className="page-title section-title">🌟 Nuestros Valores</h2>
        <div className="valores-grid">
          {valores.map((v, i) => (
            <div className="valor-card candy-card" key={i}>
              <span className="valor-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Equipo */}
      <section className="equipo">
        <h2 className="page-title section-title">👥 Nuestro Equipo</h2>
        <div className="team-grid">
          {team.map((member, i) => (
            <div
              className="team-card candy-card"
              key={i}
              style={{ '--card-bg': member.color }}
            >
              <div className="team-avatar">{member.emoji}</div>
              <h3>{member.name}</h3>
              <span className="team-role">{member.role}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
