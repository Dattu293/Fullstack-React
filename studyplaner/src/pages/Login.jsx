import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");

  const { setUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name.trim()) return;

    const userData = {
      name,
    };

    setUser(userData);

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <h1>Study Planner</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;