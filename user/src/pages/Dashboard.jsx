import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get("/profile")
      .then(res => setProfile(res.data))
      .catch(() => {
        alert("Unauthorized. Please login.");
        window.location.href = "/";
      });
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>User Dashboard</h2>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Aadhaar:</strong> {profile.aadhaar}</p>
    </div>
  );
}
