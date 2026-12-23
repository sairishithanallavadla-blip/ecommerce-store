
import { useEffect, useState } from "react";
import ProductCard from "../components/productcard";

function Home() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products and categories
  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);
        setError("");

        const productResponse = await fetch(
          "https://fakestoreapi.com/products"
        );

        const categoryResponse = await fetch(
          "https://fakestoreapi.com/products/categories"
        );

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("API request failed");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);

      } catch (error) {

        setError("Unable to load products. Please try again.");

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, []);

  // Search and category filtering
  let filteredProducts = products.filter((product) => {

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;

  });

  // Price sorting
  if (sort === "low") {

    filteredProducts.sort((a, b) => a.price - b.price);

  } else if (sort === "high") {

    filteredProducts.sort((a, b) => b.price - a.price);

  }

  if (loading) {

    return <h2 className="message">Loading Products...</h2>;

  }

  if (error) {

    return <h2 className="message">{error}</h2>;

  }

  return (

    <div className="container">

      <h1>Explore Our Products</h1>

      {/* Search */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="all">All Categories</option>

          {categories.map((cat) => (

            <option key={cat} value={cat}>
              {cat}
            </option>

          ))}

        </select>

        {/* Price Sorting */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >

          <option value="">Sort By Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>

        </select>

      </div>

      {/* Product List */}
      <div className="product-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))

        ) : (

          <p>No products found.</p>

        )}

      </div>

    </div>

  );

}

export default Home;
