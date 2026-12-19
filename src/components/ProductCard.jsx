
import { useState } from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const variantOptions = {
    Fashion: ["S", "M", "L", "XL"],
    Footwear: ["6", "7", "8", "9", "10"],
    Electronics: ["Black", "White"],
    Accessories: ["Black", "Brown", "Beige"],
    "Home & Living": ["White", "Natural"],
  };

  const options = variantOptions[product.category] || ["Standard"];

  const [selectedVariant, setSelectedVariant] = useState(options[0]);
  const [added, setAdded] = useState(false);

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const handleAddToBag = () => {
    addToCart(product, selectedVariant);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">
          {discount}% OFF
        </span>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>

        <h3>{product.name}</h3>

        <div className="product-prices">
          <strong>₹{product.price}</strong>
          <del>₹{product.mrp}</del>
        </div>

        <label className="variant-label">
          Select {product.category === "Fashion" ? "Size" :
            product.category === "Footwear" ? "Shoe Size" : "Option"}
        </label>

        <select
          className="variant-select"
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <button
          className="add-to-bag-btn"
          onClick={handleAddToBag}
        >
          {added ? "✓ Added to Bag" : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
