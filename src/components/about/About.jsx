import React from 'react'
import './About.css'
// import ThemePattern from '../../images/ThemePattern.jpeg'
import Profile from '../../images/Profile.jpeg'

const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About me</h1>
                {/* <img src={ThemePattern} alt='' /> */}
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={Profile} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>I am an experienced Frontend Developer with over 2 years of professional expertisein the field. Throughout my career, I have had the privilege of collaborating with prestegious organization, contributing to their success and growth.</p>
                        <p>My passion for frontend development is not only reflected in my experience but also in the enthusiasm and dedication I bring to each project.</p>
                    </div>
                    <div className="about-skills">
                        <ul  className='skill-list'>
                            <li>HTML & CSS</li>
                            <li>JAVASCRIPT</li>
                            <li>REACT JS</li>
                            <li>NODE JS</li>
                            <li>REACT QUERY</li>
                        </ul>
                        <ul className='skill-list'>
                            <li>REACT TESTING LIBRARY</li>
                            <li>PYTHON(DSA)</li>
                            <li>SQL</li>
                            <li>JAVA(CORE & ADVANCED)</li>
                            <li>GIT</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achivement">
                    <h1>2+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>4+</h1>
                    <p>RATING ON EVERY YEAR</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>10+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
            </div>
        </div>
    )
}

export default About