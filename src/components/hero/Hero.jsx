import './Hero.css'
import Profile from '../../images/Profile.jpeg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={Profile} alt='Profile is not found' />
        <h1><span>I'm Suresh Siliveru,</span> Front-End developer based in Hyderabad.</h1>
        <p>I am a frontend developer from Hyderabad, India with 2 Years of experience in Tata Consultancy services"</p>
        <div className="hero-action">
            <AnchorLink className='anchor-link' offset={50} href='#contact'><div className="hero-connect">Connect with me</div></AnchorLink>
            <div className="hero-resume">My Resume</div>
        </div>
    </div>
  )
}

export default Hero