import './App.css';
import Navar from './components/Navar/Navar';
import Footer from './components/Footer/Footer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Homecatagory from './pages/Homecatagory';
import Loginsignup from './pages/Loginsignup';
import Product from './pages/Product';
 import Cart from './pages/Cart';
//import Payform from './components/Payform/payform';

function App() {
  return (
    <div>
      <BrowserRouter>
      
        <Navar />
        
        <Routes>
          <Route path='/' element={<Loginsignup />} />
          <Route path='/home' element={<Home />} />
          <Route path='/products' element={<Homecatagory catagory="products" />} />
          <Route path='/sheller' element={<Homecatagory catagory="sheller" />} />
          <Route path='/grinding' element={<Homecatagory catagory="grinding" />} />
          {/* Uncomment and fix these if you have Product and Cart components */}
           <Route path='/product' element={<Product />}>
            {/*<Route path=':productId' element={<Product />} />*/}
          </Route>
          <Route path='/cart' element={<Cart />} /> 
          <Route path='/login' element={<Loginsignup />} />
        </Routes>
        <Footer />
        
      </BrowserRouter>
    </div>
  );
}

export default App;