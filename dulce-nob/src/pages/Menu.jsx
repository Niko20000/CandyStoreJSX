import { useState } from 'react'
import '../css/Menu.css'

const categories = [
  'Todos',
  'Bombones',
  'Chocolates',
  'Papas/Snacks',
  'Dulces Extranjeros',
  'Cereales',
  'Gomas de mascar',
  'Galletas',
]

const products = [
  { name: 'Bombones Rellenos',     category: 'Bombones',          emoji: '🍬', price: '$3.500', desc: 'Rellenos de frutas tropicales', hot: true  },
  { name: 'Trufas de Chocolate',   category: 'Chocolates',        emoji: '🍫', price: '$4.800', desc: 'Chocolate belga 70% cacao',    hot: true  },
  { name: 'Papas Jalapeño',        category: 'Papas/Snacks',      emoji: '🥔', price: '$2.200', desc: 'Picantes y crujientes',        hot: false },
  { name: 'Candy USA Mix',         category: 'Dulces Extranjeros',emoji: '🌈', price: '$6.500', desc: 'Mix importado desde EE.UU.',   hot: true  },
  { name: 'Cereales de Colores',   category: 'Cereales',          emoji: '🌽', price: '$3.800', desc: 'Con leche o solos, deliciosos',hot: false },
  { name: 'Chicles de Fresa',      category: 'Gomas de mascar',   emoji: '🍓', price: '$1.500', desc: 'Sabor intenso duradero',       hot: false },
  { name: 'Galletas Oreo Special', category: 'Galletas',          emoji: '🍪', price: '$4.200', desc: 'Edición especial sabor vainilla',hot:true  },
  { name: 'Bombones de Leche',     category: 'Bombones',          emoji: '🍮', price: '$2.800', desc: 'Cremosos y suaves',            hot: false },
  { name: 'Kit Kat Matcha',        category: 'Chocolates',        emoji: '🍵', price: '$5.900', desc: 'Importado de Japón',           hot: true  },
  { name: 'Doritos Fuego',         category: 'Papas/Snacks',      emoji: '🔥', price: '$2.500', desc: 'Picante extremo',              hot: false },
  { name: 'Mexican Candy',         category: 'Dulces Extranjeros',emoji: '🌶️', price: '$4.000', desc: 'Dulces mexicanos originales',  hot: true  },
  { name: 'Festival Galletas',     category: 'Galletas',          emoji: '🎊', price: '$3.100', desc: 'Variedad de sabores',          hot: false },
]

export default function Menu() {
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos'
    ? products
    : products.filter(p => p.category === active)

  return (
    <div className="menu-page">

      {/* Header decorativo */}
      <div className="menu-hero">
        <span className="menu-deco-l">🍬</span>
        <div className="menu-hero-text">
          <h1 className="page-title menu-title">🍭 Nuestro Menú</h1>
          <p>Elige tu dulce favorito y endulza tu día</p>
        </div>
        <span className="menu-deco-r">🍫</span>
      </div>

      <div className="menu-layout">

        {/* Sidebar de categorías */}
        <aside className="menu-sidebar">
          <div className="sidebar-header">
            <h3>📦 Productos</h3>
          </div>
          <ul className="cat-list">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  className={`cat-btn ${active === cat ? 'active' : ''}`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Grid de productos */}
        <section className="menu-grid-wrap">
          <h2 className="grid-title">
            {active === 'Todos' ? 'Recomendados / Los más comprados' : active}
            <span className="grid-count">{filtered.length} productos</span>
          </h2>

          <div className="products-grid">
            {filtered.map((product, i) => (
              <div className="product-card candy-card" key={i}>
                {product.hot && <span className="hot-badge">🔥 Hot</span>}
                <div className="prod-emoji">{product.emoji}</div>
                <h3 className="prod-name">{product.name}</h3>
                <p className="prod-desc">{product.desc}</p>
                <div className="prod-footer">
                  <span className="prod-price">{product.price}</span>
                  <button className="btn-candy prod-btn">+ Carrito</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
