import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import CandyBackground from './components/CandyBackground'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Carrito from './pages/Carrito'
import Nosotros from './pages/Nosotros'
import Licencias from './pages/Licencias'

export default function App() {
  return (
    <>
      <CandyBackground />
      <Header />
      <main className="page-wrapper">
        <Routes>
          <Route path="/"           element={<Home />}      />
          <Route path="/menu"       element={<Menu />}      />
          <Route path="/carrito"    element={<Carrito />}   />
          <Route path="/nosotros"   element={<Nosotros />}  />
          <Route path="/licencias"  element={<Licencias />} />
          <Route path="*"           element={<h1 style={{textAlign:'center',marginTop:'4rem',fontFamily:'Pacifico',color:'#db2777'}}>404 - Página no encontrada 🍭</h1>} />
        </Routes>
      </main>
    </>
  )
}
