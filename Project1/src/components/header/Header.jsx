import { useState } from 'react';
import ClosMenu from './img/NAV CLOSE.svg';
import LOGO from './img/LOGO (2).png';
import Menu from './img/NAV.svg';
import './Header.scss';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <div className="header">
        <div className="header_items">
          <div className="header_items_logo">
            <img src={LOGO} alt="logo"/>
          </div>
          <ul className="header_items_menu">
            <li className="header_items_menu_item"><p>Home</p></li>
            <li className="header_items_menu_item"><p>Works</p></li>
            <li className="header_items_menu_item"><p>Services</p></li>
            <li className="header_items_menu_item"><p>About</p></li>
            <li className="header_items_menu_item"><p>Contact</p></li>
          </ul>

          <div className="header_items_burger" onClick={toggleMenu}>
            <img src={Menu} alt="menu"/>
          </div>

          <div className={`header_items_burger_menu ${isOpen ? "open" : ""}`}>
            <div className="header_items_burger_menu_close" onClick={toggleMenu}>
              <img src={ClosMenu} alt="close"/>
            </div>
            <ul>
              <li>Home</li>
              <li>Works</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
