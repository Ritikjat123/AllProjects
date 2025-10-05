import React from "react";
import "../components/AddtoCart.css";

function AddtoCart({ cart, setCart }) {
  const removecard = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="my-cart">
      <h1>🛒 My Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            {/* Product Image */}
            <img src={item.image} alt={item.name} />

            {/* Product Info */}
            <div className="info">
              <h2>{item.name}</h2>
              <div className="meta">
                <span>⭐ {item.rating}</span>
                <span className="price">₹{item.price}</span>
              </div>
            </div>

            {/* Remove Button */}
            <div className="actions">
              <button
                className="remove-btn"
                onClick={() => removecard(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AddtoCart;
