import React from 'react'
import './Card.css'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";



const Card = ({iconclass, title, text, animation, showHeader}) => {
     useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
    
    <div className="card" data-aos={animation}>
      <div className='icon'>
        <i className={iconclass} ></i>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
    
    </>
    

    
  )
}

export default Card
