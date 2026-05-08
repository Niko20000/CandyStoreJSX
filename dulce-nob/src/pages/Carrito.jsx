import { useState } from 'react'
import '../css/Carrito.css'

const initialCart = [
  { name: 'Bombones Rellenos',   emoji: '🍬', price: 3500, qty: 2 },
  { name: 'Trufas de Chocolate', emoji: '🍫', price: 4800, qty: 1 },
  { name: 'Candy USA Mix',       emoji: '🌈', price: 6500, qty: 1 },
]

export default function Carrito() {
  const [cart, setCart] = useState(initialCart)

  const updateQty = (i, delta) => {
    setCart(prev => prev.map((item, idx) =>
      idx === i ? { ...item, qty: Math.max(0, item.qty + delta) } : item
    ).filter(item => item.qty > 0))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="carrito-page">

      <div className="carrito-hero">
        <h1 className="page-title">🛒 Tu Carrito</h1>
        <p>¡Estás a un paso de la dulzura!</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart candy-card">
          <span className="empty-emoji">🛒</span>
          <h2>Tu carrito está vacío</h2>
          <p>¡Agrega dulces desde el menú!</p>
          <a href="/menu" className="btn-candy">Ver Menú 🍬</a>
        </div>
      ) : (
        <div className="carrito-layout">

          {/* Items */}
          <div className="cart-items">
            {cart.map((item, i) => (
              <div className="cart-item candy-card" key={i}>
                <span className="cart-emoji">{item.emoji}</span>
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p className="cart-unit">${item.price.toLocaleString()} c/u</p>
                </div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(i, -1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(i, +1)}>+</button>
                </div>
                <span className="cart-subtotal">
                  ${(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <div className="cart-summary candy-card">
            <h2 className="summary-title">💳 Resumen</h2>
            <div className="summary-lines">
              {cart.map((item, i) => (
                <div className="summary-line" key={i}>
                  <span>{item.emoji} {item.name} x{item.qty}</span>
                  <span>${(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-amount">${total.toLocaleString()}</span>
            </div>
            <button className="btn-candy checkout-btn">
              Pagar ahora 🍭
            </button>
            <a href="/menu" className="keep-shopping">+ Seguir comprando</a>
          </div>
        </div>
      )}
    </div>
  )
}
