import React from "react";
function ProductList({ products, addToCart }) {
  return (
    <div className="box">
      <h2>Product List</h2>
      {products.length === 0 ? (
        <p>No Products Added</p>
      ) : (
        products.map((product) => (
          <div key={product.id} className="item">
            <span>
              {product.name} - ₹{product.price}
            </span>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}
export default React.memo(ProductList);