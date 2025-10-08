import React from 'react'
import './Footer.css' 

const Footer = () => {
  return (
    <div className='footer'>
      <img src="./logo.png" alt="" className='logo' />
      <div className='footer-text'>
        <div className='footer-intro'>
            <p className='intro'>
                At Kodex Africa we are developing a pipeline of African tech talents equipped with the skills, support and network that they need to solve African problems.
            </p>
        </div>
        <div className='footer-links'>
            <div className='link'>
              <h3>Quick Links</h3>
              <ul>
                  <li><a href="#" className='slide-link'>Home</a></li>
                  <li><a href="#" className='slide-link'>About Us</a></li>
                  <li><a href="#" className='slide-link'>Contact Us</a></li>
                  <li><a href="#" className='slide-link'>Login</a></li>
                  <li><a href="#" className='slide-link'>Terms & Condition</a></li>
                  <li><a href="#" className='slide-link'>Privacy Policy</a></li>
              </ul>
            </div>
          <div className='link'>
              <h3>Explore</h3>
              <ul>
                  <li><a href="#" className='slide-link'>Kodex Academy</a></li>
                  <li><a href="#" className='slide-link'>Kodex Build</a></li>
                  <li><a href="#" className='slide-link'>The Spacing</a></li>
                  <li><a href="#" className='slide-link'>Career</a></li>
              </ul>
          </div>
          <div className='contact link'>
              <h3>Contact</h3>
              <p className='address'>Plot No. A/27 iyiagu Housing Estate, Awka, Anambra State</p>
              <p>(+234)9031452508</p>
              <p>support@kodexafrica.com</p>
          </div>
        </div>
      </div>
      <div className="ruler-space">
        <hr className='ruler'/>
        <p>&copy; 2025 Kodex Africa. All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
