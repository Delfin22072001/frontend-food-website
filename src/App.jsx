import Navbar from './components/Navbar.jsx'
import Home from '../src/pages/Home.jsx';
import populardishes from './data/populardishes.js'
import Footer from './components/Footer.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu.jsx';
import menu from './data/menudishes.js'
import ScrollToTop from './components/ScrollToTop.jsx';
import Cart from './pages/Cart.jsx';

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home data={populardishes} />} />
          <Route path="/menu" element={<Menu menu={menu} />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
