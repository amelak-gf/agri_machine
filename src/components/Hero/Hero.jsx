import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png' 
import best from '../Assets/best.png'
const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
            <h2>New arivals only</h2>
            <div>
                <div className="hero-hand-icon">
                    <p>50% reduction</p>
                    <img src={hand_icon} alt=""/>
                </div>
                <p>up to Auguset 30</p>
                <p>for every one</p>
            </div>

        </div>
        <div className="hero-right">
            <img src={best} alt=""/>

        </div>

    </div>
  )
}

export default Hero