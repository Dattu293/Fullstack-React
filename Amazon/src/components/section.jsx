import { useState } from "react";
// import "../App.css";

function App() {
  const [plan, setPlan] = useState("Basic");
  const [price, setPrice] = useState("₹199/month");
  const [active, setActive] = useState(false);

  const upgradePlan = () => {
    if (plan === "Basic") {
      setPlan("Standard");
      setPrice("₹299/month");
    } else if (plan === "Standard") {
      setPlan("Premium");
      setPrice("₹499/month");
    } else {
      setPlan("Basic");
      setPrice("₹199/month");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        backgroundColor: active ? "green" : "red",
        color: "white",
      }}
    >
      <h1>NETFLIX SUBSCRIPTION</h1>

      <h2>Plan: {plan}</h2>
      <h3>Price: {price}</h3>

      <h3>Status: {active ? "Active" : "Paused"}</h3>

      {active ? (
        <div>
          <p>✅ Enjoy your shows!</p>

          {plan === "Premium" && (
            <h3>⭐ Ultra HD Enabled</h3>
          )}
        </div>
      ) : (
        <div>
          <p>❌ Subscription Paused</p>

          <h2>MORE PLANS</h2>
          <p>📺 Basic Plan - ₹199/month</p>
          <p>📺 Standard Plan - ₹299/month</p>
          <p>📺 Premium Plan - ₹499/month</p>
        </div>
      )}

      <br />

      <button onClick={upgradePlan}>
        Upgrade Plan
      </button>

      <button
        onClick={() => setActive(!active)}
        style={{ marginLeft: "10px" }}
      >
        {active ? "Pause Subscription" : "Resume Subscription"}
      </button>
    </div>
  );
}

export default App;