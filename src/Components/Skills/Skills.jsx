import React from 'react'
import './Skills.css'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Skills = () => {
  useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);

  return (
    <>
    <h2 className='skill-title'>We've Got All the Skills You Need</h2>
    <div className='skill container' data-aos='zoom-in' >
      <div className="skill-text" >
        <h1>Helping <span>Africa's</span> Bright <span> Tech</span> Minds Thrive</h1>
        <p>Here at Kodex Africa, we have a crucial role in supporting Africa's tech-savvy talents. We offer a wide range of programs aimed at nurturing valuable, long-lasting skills. Through scholarships and financial assistance, we make sure that financial challenges don't stand in the way of quality education. We focus on skill-building, offering coding bootcamps and workshops that prepare aspiring tech professionals with highly sought-after expertise.
Mentorship is at the heart of our approach, connecting emerging tech talents with experienced professionals who provide guidance and networking opportunities.
In summary, our versatile strategy encompasses education, skill development, mentorship, and entrepreneurship. We empower Africa's tech enthusiasts to thrive, innovate, and cultivate skills that stand the test of time. This, in turn, contributes to sustainable development and enhances Africa's influence in the global tech community.</p>
      <button className='btn'>Apply Now</button>
      </div>
      <div className="skill-img" >
        <img src="./skillsets.png" alt=""/>
      </div>
    </div>
    </>
    
  )
}

export default Skills
