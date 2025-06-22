import React from 'react';
import './Footer.css'
import footer_logo from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTwitter, faWhatsapp } from '@fortawesome/free-brands-svg-icons';



const Footer = () => {
  return (
    <div className='footer'>
    <div className="footer-top">
        <div className="footer-top-left">
        <img src={footer_logo} alt="" />
        <p>I am a frontend devepoer from, INDIA with 10 years of experience like Microsoft, Tesla and Apple.</p>
        </div>
        <div className="footer-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input type="email" placeholder='Enter your email' />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
    </div>
      <hr />
      <div className="footer-bottom">
      <div className='footer-icon'>
       <a href="https://www.facebook.com/"> <FontAwesomeIcon icon={faFacebook}/>
      </a> 
       <a href="https://whatsapp.com/"><FontAwesomeIcon icon={faWhatsapp}/> 
           </a>
      <a href="https://x.com/"  > <FontAwesomeIcon icon={faTwitter}/>
           </a>
       <a href="https://www.instagram.com/"> <FontAwesomeIcon icon={faInstagram}/>
           </a>

      </div>
        <p className="footer-bottom-left">© 2025 Alex Sharma. All rihgt reserved.</p>
        <div className="footer-bottom-right">
        <p>Term of Services</p>
        <p>Privacy policy</p>
        <p>Connect with me</p>
        </div>
        
      </div>
      </div>
  );
}

export default Footer;
