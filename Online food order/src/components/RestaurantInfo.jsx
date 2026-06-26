import { useContext } from "react";
import RestaurantContext from "../context/RestaurantContext";

function RestaurantInfo() {
  const { restaurantName, status, setStatus } =
    useContext(RestaurantContext);

  return (
    <div className="restaurant-info">
      <h2>{restaurantName}</h2>

      <h3>Status: {status}</h3>
      <div className="status-buttons">
      <button onClick={() => setStatus("Open")}>
        Open
      </button>

      <button onClick={() => setStatus("Closed")}>
        Closed
      </button>

      <button onClick={() => setStatus("Out for Delivery")}>
        Out for Delivery
      </button>
      </div>
    </div>
  );
}

export default RestaurantInfo;