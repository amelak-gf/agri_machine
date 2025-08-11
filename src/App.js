
import './App.css';
import Navar from './components/Navar/Navar';
import Footer from './components/Footer/Footer';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
//import Homecatagory from './pages/Homecatagory';
//import Product from './pages/Product';
//import Loginsinup from './pages/Loginsinup';
//import Cart from './pages/Cart';



function App() {
  return (
    <div >
      
      <BrowserRouter>
       <Navar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Choper' element={<homecatagory catagory="Choper"/>}/>
          <Route path='/sheller' element={<homecatagory catagory="sheller"/>}/>
          <Route path='/grinding' element={<homecatagory catagory="grinding"/>}/>
          <Route path='/product' element={<product/>}>
              <Route path=':productId' element={<product/>}/>
          </Route>
          <Route path='/login' element={<loginsignup/>}/>'
          <Route path='/cart' element={<cart/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
