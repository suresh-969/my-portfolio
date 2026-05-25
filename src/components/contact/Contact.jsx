import React from 'react'
import './Contact.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "41bc456f-6d96-48ca-b68c-92fd96c0b33d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data) {
      alert('Email sent successfully!')
    }
  };

  return (
    <div id='contact' className='contact'>
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>Open to internships, freelance work, collaborations, and exciting frontend development opportunities. Let’s turn ideas into real-world applications through code and creativity.</p>
          <div className="contact-details">
            <div className="contact-detail">
              <FontAwesomeIcon icon={faEnvelope} style={{color: "rgb(177, 151, 252)",}} />
              <p>siliverusuri969@gmail.com</p>
            </div>
            <div className="contact-detail">
              <FontAwesomeIcon icon={faPhone} style={{color: "rgb(177, 151, 252)",}} />
              <p>+91 8328513037</p>
            </div>
            <div className="contact-detail">
              <FontAwesomeIcon icon={faLocationDot} style={{color: "rgb(177, 151, 252)",}} />
              <p>Hyderabad, India.</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="name">Your Name</label>
          <input type="text" name="name" id="name" placeholder="Enter your name"/>
          <label htmlFor="email">Your Email</label>
          <input type="email" name="email" id="email" placeholder='Enter your mail' />
          <label htmlFor="message">Write your message here</label>
          <textarea name="message" id="message" rows="8" placeholder='Enter your message'></textarea>
          <button type='submit' className="contact-submit">Submit now</button>
        </form>
      </div>
    </div>
  )
}

export default Contact