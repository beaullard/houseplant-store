import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../redux/actions';
import './ShoppingCart.css';

// Shopping cart page with quantity controls and totals
const ShoppingCart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleIncrease = (plantId) => {
    dispatch(updateQuantity(plantId, 1));
  };

  const handleDecrease = (plantId) => {
    dispatch(updateQuantity(plantId, -1));
  };

  const handleRemove = (plantId) => {
    dispatch(removeFromCart(plantId));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be implemented in the future.');
  };

  if (cart.length === 0) {
    return (
      <div className="shopping-cart">
        <h1>Your Shopping Cart</h1>
        <p>Your cart is empty</p>
        <Link to="/products" className="continue-shopping">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <h1>Your Shopping Cart</h1>
      
      <div className="cart-summary">
        <p>Total Items: {totalItems}</p>
        <p className="total-cost">Total Cost: ${totalCost.toFixed(2)}</p>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-image">🌱</div>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>
            </div>
            <div className="quantity-controls">
              <button onClick={() => handleDecrease(item.id)}>-</button>
              <span className="quantity">{item.quantity}</span>
              <button onClick={() => handleIncrease(item.id)}>+</button>
            </div>
            <div className="item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button 
              className="delete-btn"
              onClick={() => handleRemove(item.id)}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
        <Link to="/products" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ShoppingCart;
