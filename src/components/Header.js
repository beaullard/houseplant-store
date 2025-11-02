import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Header component with navigation and cart counter
const Header = () => {
  const cartItems = useSelector(state => state.cart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">GreenThumb Plants</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop Plants</Link>
          <Link to="/cart" className="cart-link">
            🛒 Cart ({totalItems})
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
