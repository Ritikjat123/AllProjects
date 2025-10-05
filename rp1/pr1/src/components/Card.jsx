import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "./CreateContext";
import "../components/Card.css";

function Card() {
  const { cart, setCart } = useContext(UserContext);
  const [results, setResults] = useState([]);

  // 🧁 Add to Cart Function
  const handleAddToCart = (item) => {
    setCart([...cart, item]);
  };

  // 🍰 Remove from Cart
  const removeCard = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 🍰 Fetch API Data
  useEffect(() => {
    fetch("https://mocki.io/v1/485b03e9-99a3-4dec-90a2-22afad63f883")
      .then((res) => res.json())
      .then((data) => setResults(data.cakes || data))
      .catch((err) => console.log("Error fetching cakes:", err));
  }, []);

  return (
    <div>
      <h1 className="card-heading">🍰 Cake Menu</h1>

      <div className="card-container">
        {results.map((item) => {
          const inCart = cart.some((p) => p.id === item.id);

          return (
            <div className="card-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="rating">⭐ {item.rating}</p>
              <div className="button-group">
                <button className="buy-btn">Buy Now</button>

                {!inCart ? (
                  <button
                    className="cart-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                ) : (
                  <button
                    className="remove-btn"
                    onClick={() => removeCard(item.id)}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Card;
