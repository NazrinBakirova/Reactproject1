import React from 'react'
import "./Footer.scss"
import Img1 from './img/Group 2.png'
import Img2 from './img/Group 8.png'
import Img3 from './img/Group 9.png'
import Img4 from './img/Group 10.png'
const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer_items">
            <div className="footer_items_title"><p>Contacts</p></div>
            <div className="footer_items_text">
                <p>Want to know more or just chat?</p> 
                <p>You are welcome!</p>
            </div>
            <button className="footer_items_btn">Send message</button>
            <div className="footer_items_media">
                <div className="footer_items_media_imgs">
                    <img src={Img1} alt="" />
                    <img src={Img2} alt="" />
                    <img src={Img3} alt="" />
                    <img src={Img4} alt="" />


                </div>
                <div className="footer_items_media_desc">
                    <p>Like me on</p>
              <p>LinkedIn, Instagram, Behance, Dribble</p>
              </div>
            </div>

        </div>
      </div>
    </div>
  )
}

export default Footer
