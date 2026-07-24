import React from "react";

const Apicard = ({ products }) => {
  return (
    <div className="card">
      <img
        src={products.thumbnail}
        alt={products.title}
        className="card-image"
      />

      <div className="card-content">
        <h3 className="card-title">{products.title}</h3>

        <p className="card-rating">
          ⭐ {products.rating?.rate} ({products.rating?.count} reviews)
        </p>

        <h2 className="card-price">Rs {products.price}</h2>

        <button className="buy-btn">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Apicard;