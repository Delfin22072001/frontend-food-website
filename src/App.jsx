import Navbar from './components/Navbar.jsx'
import Home from '../src/pages/Home.jsx';
import populardishes from './data/populardishes.js'
import Footer from './components/Footer.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu.jsx';
import menu from './data/menudishes.js'
import ScrollToTop from './components/ScrollToTop.jsx';
import Cart from './pages/Cart.jsx';
import { useState } from 'react';

function App() {

  const [isDark, setIsDark] = useState(true)

  const themeChange = () => {
    setIsDark(prev => !prev)
  }

  return (
    <>
      <BrowserRouter>
        <div className={`${!isDark ? 'Light' : 'Dark'}-theme`}>
          <Navbar themeChange={themeChange} isDark={isDark} />
          <ScrollToTop />
          <main>
            <Routes>
              <Route path="/" element={<Home data={populardishes} isDark={isDark} />} />
              <Route path="/menu" element={<Menu menu={menu} />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
