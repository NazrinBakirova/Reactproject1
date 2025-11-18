import React from 'react'
import './portfolioTable.scss'
import Img1 from './img/Sloy8.png'
import Img2 from './img/reebok_web.png'
import Img3 from "./img/reebok_web (1).png"


const PortfolioTable = () => {
  return (
    <div>
      <div className="portfolio_table">
        <div className="portfolio_table_items">
            <div className="portfolio_table_items_header"><p>Portfolio</p></div>
            <div className="portfolio_table_items_container">
                <div className="portfolio_table_items_container_card">
                    <img src={Img1} alt="" className="portfolio_table_items_container_card_img" />
                    <a href='' className='portfolio_table_items_container_card_link'>Online fashion store - Homepage</a>
                </div>
                 <div className="portfolio_table_items_container_card">
                    <img src={Img2} alt="" className="portfolio_table_items_container_card_img" />
                    <a href='' className='portfolio_table_items_container_card_link'>Reebok Store - Concept</a>
                </div>
                 <div className="portfolio_table_items_container_card">
                    <img src={Img3} alt="" className="portfolio_table_items_container_card_img" />
                    <a href='' className='portfolio_table_items_container_card_link'>Braun Landing Page - Concept</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioTable
