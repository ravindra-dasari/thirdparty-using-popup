import {Link} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import './index.css'

const Header = () => (
  <nav className="nav-header">
    <div className="nav-content">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>

      <Popup
        modal
        trigger={
          <button
            type="button"
            className="hamburger-icon-button"
            data-testid="hamburgerIconButton"
          >
            <GiHamburgerMenu size={25} />
          </button>
        }
        className="popup-content"
      >
        {close => (
          <div className="popup-container">
            <button
              type="button"
              className="close-button"
              onClick={() => close()}
              data-testid="closeButton"
            >
              <IoMdClose size={20} />
            </button>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link" onClick={() => close()}>
                  <AiFillHome className="icon" />
                  <p className="nav-text">Home</p>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link" onClick={() => close()}>
                  <BsInfoCircleFill className="icon" />
                  <p className="nav-text">About</p>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </Popup>
    </div>
  </nav>
)

export default Header
