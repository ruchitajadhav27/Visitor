const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "https://visitor-backend-j21n.onrender.com";

// Keep Render free-tier backend awake by pinging every 5 minutes
if (window.location.hostname !== "localhost") {
  const ping = () => fetch(`${API_URL}/api/appointments/booked`, { method: "HEAD" }).catch(() => {});
  ping();
  setInterval(ping, 5 * 60 * 1000);
}

export default API_URL;