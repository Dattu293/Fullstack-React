function MenuList({ menu, addToCart }) {
  return (
    <div className="section">
      <h3>Menu</h3>

      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            {item.name} - ₹{item.price}

            <button
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuList;