import { useState, useEffect, useMemo, useCallback } from "react";
import RestaurantContext from "./context/RestaurantContext";
import FoodForm from "./components/FoodForm";
import MenuList from "./components/MenuList";
import Cart from "./components/Cart";
import RestaurantInfo from "./components/RestaurantInfo";
import "./App.css";

function App() {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");

  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);

  const [restaurantName] = useState("Food Paradise");
  const [status, setStatus] = useState("open");

  useEffect(() => {
    console.log("Food Ordering Dashboard Loaded");
  }, []);

  const addFood = () => {
    if (foodName.trim() === "" || price.trim() === "") return;

    const newFood = {
      id: Date.now(),
      name: foodName,
      price: Number(price),
    };

    setMenu((prev) => [...prev, newFood]);

    setFoodName("");
    setPrice("");
  };

  const addToCart = useCallback((item) => {
    setCart((prev) => [...prev, item]);
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }, []);

  const totalAmount = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.price,
      0
    );
  }, [cart]);

  return (
    <RestaurantContext.Provider
     value={{
    restaurantName,
    status,
    setStatus,
  }}
    >
      <div className="container">
        <h1>Online Food Ordering...</h1>

        <RestaurantInfo />

        <FoodForm
          foodName={foodName}
          setFoodName={setFoodName}
          price={price}
          setPrice={setPrice}
          addFood={addFood}
        />

        <MenuList
          menu={menu}
          addToCart={addToCart}
        />

        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          totalAmount={totalAmount}
        />
      </div>
    </RestaurantContext.Provider>
  );
}

export default App;
