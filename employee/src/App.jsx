import Dashboard from "./components/Dashboard";
import EmployeeProvider from "./context/EmployeeContext";
import "./App.css";

function App() {
  return (
    <EmployeeProvider>
      <Dashboard />
    </EmployeeProvider>
  );
}

export default App;

// import React, { useState, useMemo, useCallback } from "react";
// import ProductForm from "./components/ProductForm";
// import ProductList from "./components/ProductList";
// import Cart from "./components/Cart";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);
//   const addProduct = useCallback((product) => {
//     setProducts((prevProducts) => [...prevProducts, product]);
//   }, []);
//   const addToCart = useCallback((product) => {
//     setCart((prevCart) => [...prevCart, product]);
//   }, []);
//   const removeFromCart = useCallback((index) => {
//     setCart((prevCart) =>
//       prevCart.filter((_, itemIndex) => itemIndex !== index)
//     );
//   }, []);
//   const totalPrice = useMemo(() => {
//     console.log("Calculating Total...");
//     return cart.reduce((total, item) => total + item.price, 0);
//   }, [cart]);
//   return (
//     <div className="container">
//       <h1>Shopping Cart</h1>
//       <ProductForm addProduct={addProduct} />
//       <div className="sections">
//         <ProductList
//           products={products}
//           addToCart={addToCart}
//         />
//         <Cart
//           cart={cart}
//           removeFromCart={removeFromCart}
//           totalPrice={totalPrice}
//         />
//       </div>
//     </div>
//   );
// }
// export default App;