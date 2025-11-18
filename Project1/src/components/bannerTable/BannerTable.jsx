import React from 'react'
import Banner from './img/hero.png'
import './Banner.scss'

const BannerTable = () => {
  return (
    <div>
      <div className="banner_table">
        <div className="banner_table_items">
            <div className="banner_table_items_info">
                <div className="banner_table_items_info_title">
                    <p>Kelvin Kramer Designer & Developer</p>
                </div>
                <div className="banner_table_items_info_desc">
                    <p>I’m a portrait, fashion and lifestyle photographer living In New York City. During my thirteen year tenure here.</p>
                
                </div>
            </div>
            <div className="banner_table_items_img"><img src={Banner} alt="Banner"/></div>
        </div>
      </div>
    </div>
  )
}

export default BannerTable
