import React from 'react'
import './Newsletter.css'
import { useState } from 'react'

const Newsletter = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const handleSearch = (e)=>{
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("")
  }
  return (
    <div className='newsletter'>
      <div className='newsletter-content'>
        <h2 className='title'>Subscribe To Our Newsletter</h2>
        <p>In this newsletter, we will provide the latest updates and news about technology, startup ideas and business. Hope you like it.</p>
        <form className='newsletter-form' onSubmit={handleSearch}>
          <input 
            type="email" 
            placeholder='Enter Email' 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type='submit' className='btn'>Subscribe</button>
        </form>
      </div>
      <div className='newsletter-img'>
        <img src="./newsletter.png" alt="" />
      </div>
    </div>
  )
}

export default Newsletter
