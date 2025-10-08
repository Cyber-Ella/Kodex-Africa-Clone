import React from 'react'
import './Mission.css'

const Mission = () => {
  return (
    <div className='mission-container container'>
      <div className="support-images">
        <div className="div-small">
          <img src="./kdpx3.jpeg" alt="Support" className="small" />
        </div>        
        <div className="div-big">
          <img src="./supportUs.jpeg" alt="Support" className="big" />
        </div>
      </div>
       

      <div className='text-div background'>
        <div className="support-icon">
       <i class="fa-solid fa-handshake-angle fa-support"></i>
      </div>
        <p className='subtitle'>SUPPORT US</p>
        <h2 className='title'>Support the Mission</h2>
        <p className='test'>
          Kodex Africa is on the mission of empowering the bright minds in Africa and drive technological innovation across the continent. Your support is essential in helping us achieve this goal and create a lasting impact. Your financial contributions directly assist our initiatives, which include providing scholarships and funding tech education programs. Every donation, regardless of its size, plays a significant role in advancing our mission.
          You can also consider volunteering your time and expertise. Your skills can make a meaningful difference by mentoring aspiring tech professionals, participating in educational workshops, or assisting with our various projects. If you represent an organization or business, you can explore partnership opportunities with Kodex Africa. Collaborative efforts have the potential to expand our reach and generate innovative solutions to tech challenges in Africa.
          Become an advocate for tech education and innovation in Africa. Spread the word about our mission, engage with policymakers, and help raise awareness about the importance of supporting tech talent in the region. Additionally, you can contribute by donating tech equipment or educational materials to enhance our educational programs and resources.
          By supporting Kodex Africa, you are making an investment in the future of Africa's tech industry and contributing to sustainable development. Join us in empowering the next generation of tech leaders and innovators. Together, we can shape a brighter future for Africa's tech ecosystem.
        </p>
        <button className='btn'>Partner With Us</button>
      </div>
       
    </div>
  )
}

export default Mission
