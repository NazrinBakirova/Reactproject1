import React from 'react'
import './skills.scss'
import Img1 from './img/graphic 1.svg'
import Img2 from './img/Group (1).png'
import Img3 from './img/browser 1.svg'


const SkillsTable = () => {
  return (
    <div>
      <div className="skills_table">
        <div className="skills_table_container">
            <div className="skills_table_container_card">
                <img src={Img1} alt="" className="skills_table_container_card_img" width="68px" height="68px" />
                <div className="skills_table_container_card_title"><p>UI/UX Design</p></div>
                <div className="skills_table_container_card_desc"><p>Our design is translated into comprehensive digital environments built on latest development standards.</p></div>
            </div>
            <div className="skills_table_container_card">
                <img src={Img2} alt="" className="skills_table_container_card_img" width="68px" height="68px"/>
                <div className="skills_table_container_card_title"><p>Development</p></div>
                <div className="skills_table_container_card_desc"><p>Our design is translated into comprehensive digital environments built on latest development standards.</p></div>
            </div>
            <div className="skills_table_container_card">
                <img src={Img3} alt="" className="skills_table_container_card_img" width="68px" height="68px" />
                <div className="skills_table_container_card_title"><p>software testing</p></div>
                <div className="skills_table_container_card_desc"><p>Our design is translated into comprehensive digital environments built on latest development standards.</p></div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default SkillsTable
