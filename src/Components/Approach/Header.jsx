import React from 'react'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Header = (animation) => {
 useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);


  return (
    <div>
      <h2 className="approach-title" data-aos={animation}>
          Our Approach
        </h2>
    </div>
  )
}

export default Header
