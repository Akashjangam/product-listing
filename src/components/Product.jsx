// Reusable Product Component

import "./Product.css";

function Product({ name, price, image, stock }) {
  return (
    <div className="product-card">
      {/* Product Image */}
      <img src={image} alt={name} className="product-image" />

      {/* Product Name */}
      <h2>{name}</h2>

      {/* Product Price */}
      <p className="price">₹{price}</p>

      {/* Conditional Rendering */}
      <p className={stock ? "available" : "unavailable"}>
        {stock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

export default Product;