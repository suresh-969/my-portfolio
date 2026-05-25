import React from 'react'
import './Services.css'
import { servicesData } from '../../utils/services-utils'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons'

const Services = () => {
  return (
    <div id='services' className='services'>
        <div className="services-title">
            <h1>My Services</h1>
        </div>
        <div className="services-container">
            {servicesData.map((service, index) => {
                return <div key={index} className="sevices-farmat">
                    <h3>{service.sNo}</h3>
                    <h2>{service.sName}</h2>
                    <p>{service.desc}</p>
                    <div className="services-readmore">
                        <p>Read more</p>
                        <FontAwesomeIcon icon={faArrowRightLong} style={{color: "rgba(240, 240, 240, 1)",}} />
                    </div>
                </div>
            })}
        </div>

    </div>
  )
}

export default Services