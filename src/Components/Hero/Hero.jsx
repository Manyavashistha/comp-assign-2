import React from 'react';
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll';


const Hero = () => {
  return (
    <div   id='home' className='hero'>
  <img src={profile_img} alt="" />
      <h1><span>I'm Alex Sharma,</span> frontend developer based in INDIA.</h1>
      <p>Design website architecture and develop website layout/user interface using standard HTML/CSS practices</p>
      <div className="hero-action">
      <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
      <div className="hero-resume">MY Resume</div>   
  
      </div>
    </div>
  );
}

export default Hero;
