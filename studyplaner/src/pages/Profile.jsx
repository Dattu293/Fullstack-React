import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Navbar from "../components/Navbar";

function Profile() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Navbar />

      <div className="profile">
        <h2>User Profile</h2>

        <h3>
          Welcome, {user?.name}
        </h3>
      </div>
    </>
  );
}

export default Profile;