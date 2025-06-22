import React from 'react';
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile_img.svg'
import { motion } from "motion/react"

const About = () => {
  return (
    <div  id='about' className='about'>
        <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
    </div>
    <div className="about-section">
        <motion.div
   initial={{opacity:0, x:-200}}
          transition={{duration:1.7}}
          whileInView={{opacity:1, x:0}}
          viewport={{once:true}}
        
         className="about-left">
            <img src={profile_img} alt="" />
        </motion.div>
        <div className="about-right">
        <div className="about-para">
            <p>Web Developers responsibilities include building responsive websites using HTML/CSS, JavaScript, and other programming languages, as well as managing web server and site technical performance.</p>
            <p>Ultimately, the role of the Web Developer is to create visually appealing sites that feature user-friendly design and clear navigation.</p>
        </div>
        <div className="about-skills">
        <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{width:"70%"}}/></div>
            <div className="about-skill"><p>React Js </p><hr style={{width:"60%"}}/></div>
            <div className="about-skill"><p>BootStrap</p><hr style={{width:"50%"}}/></div>
        </div>
        </div>
        </div>
        <motion.div 
        initial={{opacity:0, y:100}}
          transition={{duration:2}}
          whileInView={{opacity:1, y:0}}
          viewport={{once:true}}
        
        className="about-achievements">
        <div className="about-achievment">
           <h1>10+</h1>
           <p>YEARS  OF EXPERIENCE</p>
        </div><hr/>
        <div className="about-achievment">
           <h1>90+</h1>
           <p>PROJECTS COMPLETED</p>
        </div><hr/>
        <div className="about-achievment">
           <h1>15+</h1>
           <p>HAPPY CLIENTS</p>
        </div>
        </motion.div>
    </div>
       
   
  );
}

export default About;
