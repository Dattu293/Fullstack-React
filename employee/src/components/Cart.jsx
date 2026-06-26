import React from "react";
function Cart({ cart, removeFromCart, totalPrice }) {
  return (
    <div className="box">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="item">
            <span>
              {item.name} - ₹{item.price}
            </span>

            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        ))
      )}
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}
export default React.memo(Cart);