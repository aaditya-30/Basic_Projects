import React from "react";
import '../src/App.css';

const ProductCard = ({ products }) => {
  return (
    <div className="cards-container">
      {products.map((product, index) => (
        <div className={`card ${product.instock ? 'instock' : 'outofstock'}`} key={index}>
          <h2 className="product-name">{product.name}</h2>
          <p className="product-price">₹{product.price.toLocaleString()}</p>
          <span className={`stock ${product.instock ? 'green' : 'red'}`}>
            {product.instock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;
