import { useState } from "react";
import "./App.css";
function App() {
  const [plan, setPlan] = useState("Basic");
  const [price, setPrice] = useState("₹199/month");
  const [status, setStatus] = useState("Active");

  const upgradePlan = () => {
    if (plan === "Basic") {
      setPlan("Standard");
      setPrice("₹499/month");
    } else if (plan === "Standard") {
      setPlan("Premium");
      setPrice("₹649/month");
    }
    else if(plan === "Premium"){
      setPlan("Basic");
      setPrice("₹199/month");
    }
  };

  const pauseSubscription = () => {
    setStatus("Paused");
  };

  const resumeSubscription = () => {
    setStatus("Active");
  };

  return (
    <div>
      <h1>Netflix Subscription</h1>

      <h2>Plan: {plan}</h2>
      <h3>Price: {price}</h3>
      <h3>Status: {status}</h3>

      {status === "Paused" ? (
        <p>❌ Subscription Paused</p>
      ) : (
        <p>✅ Enjoy your shows!</p>
      )}

      {plan === "Premium" && <h3>⭐ Ultra HD Enabled</h3>}

      <button onClick={upgradePlan}>Upgrade Plan</button>
      <button onClick={pauseSubscription}>Pause Subscription</button>
      <button onClick={resumeSubscription}>Resume Subscription</button>
    </div>
  );
}

export default App;