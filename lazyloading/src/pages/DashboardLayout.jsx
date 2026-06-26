import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <nav>
        <Link to="/dashboard">Home</Link> |{" "}
        <Link to="/dashboard/profile">Profile</Link> |{" "}
        <Link to="/dashboard/settings">Settings</Link> |{" "}
        <Link to="/product/101">Product 101</Link>
      </nav>

      <br />

      <button onClick={handleLogout}>Logout</button>

      <hr />

      <Outlet />
    </div>
  );
}