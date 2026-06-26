import React, { useState } from "react";
function ProductForm({ addProduct }) {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productName || !productPrice) {
      alert("Please enter product details");
      return;
    }
    const newProduct = {
      id: Date.now(),
      name: productName,
      price: Number(productPrice),
    };
    addProduct(newProduct);
    setProductName("");
    setProductPrice("");
  };
  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Enter Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Price"
        value={productPrice}
        onChange={(e) => setProductPrice(e.target.value)}
      />

      <button type="submit">
        Add Product
      </button>
    </form>
  );
}

export default ProductForm;