import { useState } from "react";
import products from "./data/products.json";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item, index) => index !== id
    );

    setCart(updatedCart);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Store</h1>

      <h2>Products</h2>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px"
          }}
        >
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>
        </div>
      ))}

      <hr />

      <h2>Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <h3>Cart is Empty</h3>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid green",
              padding: "10px",
              margin: "10px"
            }}
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button
              onClick={() => removeFromCart(index)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}


export default App;