import React from 'react'
import './MyWork.css'
import { myWorkData } from '../../utils/my-work-utils'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons'

const MyWork = () => {
  return (
    <div id='work' className='mywork'>
        <div className="mywork-title">
            <h1>My latest work</h1>
        </div>
        <div className="mywork-container">
            {myWorkData.map((work,index) => {
                return <img key={index} src={work.image} alt='Not found'/>
            })}
        </div>
        <div className="mywork-showmore">
          <p>Show More</p>
          <FontAwesomeIcon icon={faArrowRightLong} style={{color: "rgba(240, 240, 240, 1)",}} /> 
        </div>
    </div>
  )
}

export default MyWork