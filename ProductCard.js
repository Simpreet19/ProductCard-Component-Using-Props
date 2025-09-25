import React from 'react';
import './ProductCard.css';

function ProductCard({ image, title, description, price, onAddToCart }) {
  const handleClick = () => {
    console.log('Button clicked for:', title);
    onAddToCart(title);
  };

  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />
      <h2 className="product-title">{title}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">₹{price}</p>
      <button className="add-to-cart-btn" onClick={handleClick}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;