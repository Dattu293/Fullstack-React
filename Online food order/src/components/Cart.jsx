function Cart({
  cart,
  removeFromCart,
  totalAmount
}) {
  return (
    <div className="section">
      <h3>Cart</h3>

      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - ₹{item.price}

            <button
              onClick={() =>
                removeFromCart(index)
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h2>Total Amount: ₹{totalAmount}</h2>
    </div>
  );
}

export default Cart;