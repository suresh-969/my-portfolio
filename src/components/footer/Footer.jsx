import React from 'react'
import './Footer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser } from '@fortawesome/free-regular-svg-icons'

const Footer = () => {
  return (
    <div id='footer' className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <h1>Suresh</h1>
          <p>I am a frontend developer from, India with 2 Years of experience in Tata Consultancy Services.</p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <FontAwesomeIcon icon={faCircleUser} style={{color: "rgb(177, 151, 252)",}} />
            <input type="email" name="email" id="email" placeholder='Enter your email' />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">
          © 2026 Suresh Siliveru. ALl rights reserved.
        </p>
        <div className="footer-bottom-right">
          <p>terms of Service</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer