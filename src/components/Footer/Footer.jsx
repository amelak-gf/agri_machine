import React from 'react'
import './Footer.css'
//import footer_logo from '../Assets/logo.png'
import whatsup_icon from '../Assets/whatsup.png'
import instagram_icon from '../Assets/instagram.png'
import facebook_icon from '../Assets/facebook.png'
const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer_logo'> 
            
            <p>Amelak general metal work</p>
        </div>


        <ul className='footer_links'>
            <li>company</li>
            <li>product</li>
            <li>offices</li>
            <li>about</li>
            <li>contacts</li>
        </ul>
        <div className='footer_social_icons'>
            <div className='footer _icons_continer'>
                <img src={instagram_icon} alt=""/>

            </div>
            <div className='footer _icons_continer'>
                <img src={facebook_icon} alt=""/>

            </div>
            <div className='footer _icons_continer'>
                <img src={whatsup_icon} alt=""/>

            </div>
           

            
        </div>
     <div className='footer_copy_right'>
        <hr/>
        <p>copy right @2025 all right is reserved</p>
        </div>

    </div>
  )
}

export default Footer