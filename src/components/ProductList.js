import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions';
import './ProductList.css';

// Product listing page with categories and add to cart functionality
const ProductList = () => {
  const plants = useSelector(state => state.plants);
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(plants.map(plant => plant.category))];
  const filteredPlants = selectedCategory === 'All' 
    ? plants 
    : plants.filter(plant => plant.category === selectedCategory);

  const isInCart = (plantId) => {
    return cart.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="product-list">
      <h1>Our Plant Collection</h1>
      
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="plants-grid">
        {filteredPlants.map(plant => (
          <div key={plant.id} className="plant-card">
            <div className="plant-image">🌱</div>
            <h3>{plant.name}</h3>
            <p className="plant-category">{plant.category}</p>
            <p className="plant-price">${plant.price}</p>
            <p className="plant-description">{plant.description}</p>
            <button
              className={`add-to-cart-btn ${isInCart(plant.id) ? 'disabled' : ''}`}
              onClick={() => handleAddToCart(plant)}
              disabled={isInCart(plant.id)}
            >
              {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
