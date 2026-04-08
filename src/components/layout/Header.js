import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';  
import AuthContext from '../../context/authContext';

const Header = ({ onLogout }) => {
   
  return (
    <AuthContext.Consumer>
      {(ctx) => {
        return (<header className="header">
      <Link to="/">
        <img
          className='login-logo' 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png" 
          alt="Amazon Logo"
        />
      </Link>

      <div className="header_search">
        <input type="text" className="header_Input" />
        <i className="fa-solid fa-magnifying-glass header_searchIcon"></i>
      </div>

      <div className="header_nav">
        {ctx.isLoggedIn ? (<Link to="/login" onClick={(onLogout)}>
          <div className="header_option">
            <span className="header_optionOne">Hello User</span>
            <span className="header_optionTwo">Sign Out</span>
          </div>
        </Link>) : (<Link to="/login">
          <div className="header_option">
          <span className="header_optionOne">Returns</span>
          <span className="header_optionTwo">& Orders</span>
        </div>
        </Link>)}
        <div className="header_option">
          <span className="header_optionOne">Your</span>
          <span className="header_optionTwo">Prime</span>
        </div>

        <div className="header_optionBasket">
          <i className="fa-solid fa-cart-shopping"></i>
          <span className="header_optionTwo header_basketCount">0</span>
        </div>
      </div>
    </header>);
      }}
    </AuthContext.Consumer>
    
  );
};

export default Header;