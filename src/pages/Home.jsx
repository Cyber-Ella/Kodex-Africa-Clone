import React from 'react'
import Hero from '../Components/Hero/Hero'

import Newsletter from '../Components/Newsletter/Newsletter'
import Mission from '../Components/Mission/Mission'
import Card from '../Components/Approach/Card'
import LearnMore from '../Components/LearnMore/LearnMore'
import Header from '../Components/Approach/header'
import Testimonials from '../Components/Testimonials/Testimonials'
import Skills from '../Components/Skills/Skills'
import Brochure from '../Components/Brochure/Brochure'
import Breaker from '../Components/Breaker/Breaker'

const Home = () => {
  return (
    <div>
 
      <Hero/>
      <div className="card-container">
        <Header animation={'fade-up'}></Header> 
        <div className="cards-container">     
          <Card iconclass={'fa-solid fa-handshake-angle fa-icon'} title={'Partnership and Collaboration'} text={'We leverage strategic partnerships and collaborations in building the next generation of Africa’s Innovators'} animation={'fade-left'} />
          <Card iconclass={'fa fa-user fa-icon'} title={'Community of Problem Solvers'} text={'Through our pair-peer learning model, we build a community of problem solvers.'} animation={'fade-up'} />
          <Card iconclass={'fa fa-line-chart fa-icon'} title={'Delivery of Satisfying Services'} text={'By interpreting our client’s vision, we deliver satisfying services that yield business growth and increases their scoop of influence.'} animation={'fade-right'} />
        </div>
      </div>
      <Breaker/>
      <div className="learn-more-container">
        <LearnMore title={'Kodex Academy'} text={'Kodex Academy Provides an Extensive selection of courses covering full-stack web development, mobile app development, UI/UX design, and data analysis.'} animation={'flip-left'}/>
        <LearnMore title={'Kodex Build'} text={'Kodex Build operates as a complete development studio, delivering cutting-edge product development services to both corporate clients and individuals.'} animation={'flip-up'}/>
        <LearnMore title={'The Space NG'} text={'The Space NG aims at establishing an environment and community that fosters collaboration, connecting entrepreneurs, professionals, and creatives while offering growth opportunities.'} animation={'flip-right'}/>
      </div>
      <Skills/>
      <Brochure/>
      <Mission/>
      <Testimonials/>
      <Newsletter/>
    </div>
  )
}

export default Home
