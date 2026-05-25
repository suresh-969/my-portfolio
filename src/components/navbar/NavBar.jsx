import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faBars, faBriefcase, faXmark} from '@fortawesome/free-solid-svg-icons'
import { useRef, useState } from 'react'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Navbar = () => {
  const [menu,setMenu]=useState("about");
  const menuRef= useRef()
  const openMenu = () => {
    menuRef.current.style.right="0";
  }
  const closeMenu = () => {
    menuRef.current.style.right="-300px";
  }
  return (
    <div className='navbar'>
      <FontAwesomeIcon icon={faBriefcase} size='4x' color='#84d5dbff'/>
      <FontAwesomeIcon icon={faBars} size='2x' className='nav-mob-open' onClick={openMenu}/>
      <ul className="nav-menu" ref={menuRef}>
        <FontAwesomeIcon className='nav-mob-close' icon={faXmark} onClick={closeMenu}/>
        <li><AnchorLink className='anchor-link' offset={50} href='#home'><p className={ menu === 'home' ? 'selected' : ''} onClick={() => setMenu("home")}>Home</p></AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#about'><p className={ menu === 'about' ? 'selected' : ''} onClick={() => setMenu("about")}>About Me</p></AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#services'><p className={ menu === 'services' ? 'selected' : ''} onClick={() => setMenu("services")} >Services</p></AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#work'><p className={ menu === 'work' ? 'selected' : ''} onClick={() => setMenu("work")} >Portfolio</p></AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p className={ menu === 'contact' ? 'selected' : ''} onClick={() => setMenu("contact")}>Contact</p></AnchorLink></li>
      </ul>
      <AnchorLink className='anchor-link' offset={50} href='#contact'><div className="nav-connect">Connect With Me</div></AnchorLink>
    </div>
  )
}

export default Navbar