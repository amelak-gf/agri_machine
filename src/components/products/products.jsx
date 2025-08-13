import React from 'react'
import './product.css'
import chopper from '../Assets/chopper.png'; 
// Assuming 
import sheller2 from '../Assets/sheller2.png';
import new_sheller from '../Assets/new_sheller.png';
import { Link } from 'react-router-dom';

const products = () => {
  return (
       <h1> Agricaltural Machineries
    <div className='products'>
      
      <div className='product-1'>
      <img src= {chopper} alt=""/>
      <h3>Chopping machine</h3>
      <p> A fodder chopping machine, also known as a chaff cutter or forage chopper, is an agricultural device used to cut hay, straw, and other green or dry fodder into small, manageable pieces for livestock. These machines improve feed digestibility, reduce wastage, and streamline the feeding process for various animals like cattle, sheep, and horse. </p>
      <Link to='/cart'><button>Buy</button></Link>
      </div>

    


    
    <div className='products-2'>
      <img src= {sheller2} alt=""/>
      <h1>sheller machine gasoline engine</h1>

      <p>A maize sheller machine, also known as a corn thresher, is a device used to separate maize kernels from the cob. These machines can be manual or motorized and are designed to efficiently and quickly remove kernels, reducing manual labor and increasing productivit</p>

       

       <Link to='/cart'><button>Buy</button></Link>
       <a href="https://t.me/mache_12" target="hey">contact using tellegram</a>
       </div>

      <div className='products-3'>
        <img src= {new_sheller} alt=""/>
        <h1>sheller machine with dissele engine</h1>

        <p>A maize sheller machine, also known as a corn thresher, is a device used to separate maize kernels from the cob. These machines can be manual or motorized and are designed to efficiently and quickly remove kernels, reducing manual labor and increasing productivity. 
      </p>
          <Link to='/cart'><button>Buy</button></Link>
          
      </div>
      


    






      
    </div>
    </h1>
    
  )
}

export default products