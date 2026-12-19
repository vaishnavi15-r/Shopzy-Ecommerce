
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const categories = [
  { name: "Fashion", emoji: "👗" },
  { name: "Footwear", emoji: "👟" },
  { name: "Electronics", emoji: "🎧" },
  { name: "Accessories", emoji: "👜" },
  { name: "Home & Living", emoji: "🏠" },
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Filter products by category and search
  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (sortBy === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    filteredProducts.sort((a, b) => {
      const discountA = (a.mrp - a.price) / a.mrp;
      const discountB = (b.mrp - b.price) / b.mrp;
      return discountB - discountA;
    });
  }

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span>DISCOVER THE LATEST TRENDS</span>
          <h1>Everything you love.<br />One place.</h1>
          <p>
            Explore fashion, technology and everyday essentials.
          </p>
          <button onClick={() =>
            document.getElementById("trending")?.scrollIntoView({
              behavior: "smooth"
            })
          }>
            Explore Collection
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="section-heading">
          <h2>Shop by Category</h2>
          <p>Find something you will love.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              className={`category-card ${
                selectedCategory === category.name ? "active" : ""
              }`}
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                document.getElementById("trending")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <span>{category.emoji}</span>
              <h3>{category.name}</h3>
            </button>
          ))}
        </div>
      </section>

      {/* Product Listing */}
      <section className="featured-products" id="trending">

        <div className="section-heading">
          <h2>Trending Products</h2>
          <p>Discover our latest collection.</p>
        </div>

        {/* Search and Sort */}
        <div className="product-controls">

          <input
            type="text"
            placeholder="Search products or brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
          </select>

        </div>

        {/* Category Filter */}
        <div className="filter-buttons">
          <button
            className={selectedCategory === "All" ? "selected" : ""}
            onClick={() => setSelectedCategory("All")}
          >
            All Products
          </button>

          {categories.map((category) => (
            <button
              key={category.name}
              className={
                selectedCategory === category.name ? "selected" : ""
              }
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <p className="results-count">
          Showing {filteredProducts.length} products
        </p>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="empty-products">
            <h3>No products found</h3>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}>
              Clear Filters
            </button>
          </div>
        )}

      </section>

    </main>
  );
}

export default Products;
