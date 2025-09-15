import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/footer';
import Home from './pages/Home/Home';
import Product from './pages/Product/Product';
import { CartProvider } from './contexts/CartContext';
import Cart from './pages/Cart/Cart';
import AllProducts from './pages/AllProducts/AllProducts';

function App() {
  return (
    <CartProvider>
      <BrowserRouter >
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produto/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/all-products" element={<AllProducts />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;



