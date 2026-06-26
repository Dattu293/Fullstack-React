import { useState, useEffect } from "react";

function Footer() {
  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    const element = document.getElementById("profile-visits");

    if (element) {
      element.textContent = `Profile Visits: ${visitCount}`;
    }
  }, [visitCount]);

  const handleVisit = () => {
    setVisitCount(visitCount + 1);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Page</h1>

      <h2 id="profile-visits">Profile Visits: 0</h2>

      <button onClick={handleVisit}>
        Visit Profile
      </button>

      {visitCount >= 5 && (
        <h2 style={{ color: "green" }}>
          Popular Profile
        </h2>
      )}
    </div>
  );
}

export default Footer;