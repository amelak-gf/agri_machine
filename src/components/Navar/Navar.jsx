import React, { useState } from 'react'
import './Navar.css'

import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
const Navar = () => {
    const [menu,setMenu]=useState("choper");
  return (
    <div className='navar'
>        <div className='navar-logo'>
            <img src={logo} alt =""/>
            <p>Amelak general metal work</p><br/>
            
        </div>
        <ul className='navar-menu'>
            <li onClick={()=>{setMenu("Home")}}><Link style={{textDecoration: 'none'}} to='/'>Home</Link> {menu==="Home"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Choper")}}><Link style={{textDecoration: 'none'}} to='/Choper'>Choper</Link> {menu==="Choper"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Sheller")}}><Link style={{textDecoration: 'none'}}  to='/Sheller'>Sheller</Link> {menu==="Sheller"?<hr/>:<></>}   </li>
            <li onClick={()=>{setMenu("Grinding ")}}><Link style={{textDecoration: 'none'}} to='/Grinding'>Grinding</Link> {menu==="Grinding "?<hr/>:<></>}  </li>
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