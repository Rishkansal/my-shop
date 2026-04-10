import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getCategories, getProducts, getProductsByCategory } from "../services/api";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";
  const sortOrder = searchParams.get("sort") || "default";

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch(() => console.log("could not load categories"));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");

    const fetchData =
      selectedCategory === "all"
        ? getProducts()
        : getProductsByCategory(selectedCategory);

    fetchData
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      });
  }, [selectedCategory]);

  function handleCategoryChange(cat: string) {
    const params: Record<string, string> = { category: cat };
    if (sortOrder !== "default") params.sort = sortOrder;
    setSearchParams(params);
  }

  function handleSortChange(val: string) {
    const params: Record<string, string> = { sort: val };
    if (selectedCategory !== "all") params.category = selectedCategory;
    setSearchParams(params);
  }

  let displayProducts = [...products];
  if (sortOrder === "asc") {
    displayProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    displayProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="home-page">
      <h1 className="page-title">All Products</h1>

      <div className="filters-bar">
        <div className="filter-group">
          <label>Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by price:</label>
          <select
            value={sortOrder}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>

      {loading && <p className="status-msg">Loading products...</p>}
      {error && <p className="status-msg error-msg">{error}</p>}

      {!loading && !error && (
        <div className="product-grid">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              category={product.category}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;
