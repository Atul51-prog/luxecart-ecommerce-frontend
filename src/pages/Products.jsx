import { useEffect, useState } from "react";
import ProductCard from "../components/product/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");
  useEffect(() => {
    async function getProducts() {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();

      setProducts(data.products);
      setLoading(false);
    }

    getProducts();
  }, []);

  if (loading) {
    return <h1>Loading Products.....</h1>;
  }

  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "all" || product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOption === "price-low") {
    return a.price - b.price;
  }

  if (sortOption === "price-high") {
    return b.price - a.price;
  }

  if (sortOption === "rating-high") {
    return b.rating - a.rating;
  }

  return 0;
});
  const categories = ["all", ...new Set(products.map((product) => product.category))];

  return (
    <div className="products-page">
      <h1>Products Page</h1>

      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="category-filter">
  {categories.map((category) => (
    <button
      key={category}
      onClick={() => setSelectedCategory(category)}
      className={selectedCategory === category ? "active-category" : ""}
    >
      {category}
    </button>
  ))}
</div>
<select
  className="sort-select"
  value={sortOption}
  onChange={(e) => setSortOption(e.target.value)}
>
  <option value="default">Default</option>
  <option value="price-low">Price: Low to High</option>
  <option value="price-high">Price: High to Low</option>
  <option value="rating-high">Rating: High to Low</option>
</select>

      <div className="products-grid">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;