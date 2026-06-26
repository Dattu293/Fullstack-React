function FoodForm({
  foodName,
  setFoodName,
  price,
  setPrice,
  addFood
}) {
  return (
    <div className="food-section">
      <h3>Add Food Item</h3>

      <input
        type="text"
        placeholder="Food Name"
        value={foodName}
        onChange={(e) => setFoodName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addFood}>
        Add Food
      </button>
    </div>
  );
}

export default FoodForm;