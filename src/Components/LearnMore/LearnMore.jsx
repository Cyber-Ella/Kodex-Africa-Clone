import React from 'react'
import './LearnMore.css'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";



const LearnMore = ({ title, text, animation}) => {
     useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
    <div className="learn-more" data-aos={animation}>
      <h3>{title}</h3>
      <p>{text}</p>
      <div>
        <button className='btn'>Learn More</button>
      </div>
    </div>
    
    </>
    

    
  )
}

export default LearnMore
