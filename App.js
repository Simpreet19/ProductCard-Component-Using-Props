import React, { useState } from 'react';
import ProductCard from './ProductCard';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (productTitle) => {
    console.log('Adding to cart:', productTitle);
    setCart((prevCart) => [...prevCart, productTitle]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="app">
      <h1>🛍️ My Store</h1>

      {/* Product List */}
      <div className="products-container">
        <ProductCard
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"
          title="Wireless Headphones"
          description="Premium noise-cancelling headphones with 30-hour battery life and crystal-clear audio quality."
          price="2,999"
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop"
          title="Smart Watch"
          description="Advanced fitness tracker with heart rate monitoring, GPS, and smartphone connectivity."
          price="4,999"
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop"
          title="Smartphone"
          description="Latest flagship smartphone with advanced camera system and lightning-fast performance."
          price="24,999"
          onAddToCart={handleAddToCart}
        />
      </div>

      {/* Cart Section */}
      <div className="cart-section">
        <h2>
          🛒 Shopping Cart 
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </h2>
        
        {cart.length === 0 ? (
          <p className="cart-empty">Your cart is empty. Start shopping!</p>
        ) : (
          <ul className="cart-list">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <span>{item}</span>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;