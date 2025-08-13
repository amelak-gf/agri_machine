import React, { useState } from 'react'
import './Navar.css'

import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
const Navar = () => {
    const [menu,setMenu]=useState("products");
  return (
    <div className='navar'
>        <div className='navar-logo'>
            <img src={logo} alt =""/>
            <p>Amelak general metal work</p><br/>
            
        </div>
        <ul className='navar-menu'>
            <li onClick={()=>{setMenu("Home")}}><Link style={{textDecoration: 'none'}} to='/'>Home</Link> {menu==="Home"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("products")}}><Link style={{textDecoration: 'none'}} to='/products'>products</Link> {menu==="products"?<hr/>:<></>}</li>
              
            
            <a href="https://t.me/mache_12 " target='hey'>chat</a>
        </ul>
        <div className="navar-login-cart">
           <Link to='/login'><button>login</button></Link>
           <Link to ='/cart'><img src = {cart_icon} alt=""/></Link> 
            <div  className='navar-cart-count'>0</div>
            
        </div>

    </div>
  )
}

export default Navar