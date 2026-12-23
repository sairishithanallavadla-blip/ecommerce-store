
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

function Product() {

  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found");
        }

        setProduct(data);

      } catch (error) {

        setError("Unable to load product details.");

      } finally {

        setLoading(false);

      }

    };

    fetchProduct();

  }, [id]);

  if (loading) {

    return <h2 className="message">Loading...</h2>;

  }

  if (error) {

    return <h2 className="message">{error}</h2>;

  }

  if (!product) {

    return <h2>Product Not Found</h2>;

  }

  return (

    <div className="details-container">

      <img
        src={product.image}
        alt={product.title}
      />

      <div className="details-info">

        <h1>{product.title}</h1>

        <p className="price">
          ${product.price.toFixed(2)}
        </p>

        <p>
          Category: {product.category}
        </p>

        <p>
          ⭐ {product.rating?.rate ?? "N/A"}
          ({product.rating?.count ?? 0} reviews)
        </p>

        <h3>Description</h3>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to="/">
          ← Continue Shopping
        </Link>

      </div>

    </div>

  );

}

export default Product;
