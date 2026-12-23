
import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

function Cart() {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    grandTotal
  } = useCart();

  // Empty cart
  if (cart.length === 0) {

    return (

      <div className="empty-cart">

        <h1>Your Cart is Empty 🛒</h1>

        <p>You haven't added any products yet.</p>

        <Link to="/">
          Continue Shopping
        </Link>

      </div>

    );

  }

  return (

    <div className="container">

      <h1>Shopping Cart</h1>

      <div className="cart-list">

        {cart.map((item) => (

          <div className="cart-item" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="cart-info">

              <h3>{item.title}</h3>

              <p>
                Price: ${item.price.toFixed(2)}
              </p>

              {/* Quantity Controls */}
              <div className="quantity">

                <button
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>

              </div>

              {/* Item Total */}
              <p>
                Item Total: $
                {(item.price * item.quantity).toFixed(2)}
              </p>

              {/* Remove Button */}
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Grand Total */}
      <div className="grand-total">

        <h2>
          Grand Total: ${grandTotal.toFixed(2)}
        </h2>

        <Link to="/">
          Continue Shopping
        </Link>

      </div>

    </div>

  );

}

export default Cart;
