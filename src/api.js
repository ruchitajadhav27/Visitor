const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "https://visitor-backend-2pvc.onrender.com";

// Keep Render free-tier backend awake — ping lightweight health endpoint every 4 minutes
if (window.location.hostname !== "localhost") {
  const ping = () => fetch(`${API_URL}/api/health`).catch(() => {});
  ping();
  setInterval(ping, 4 * 60 * 1000);
}

export default API_URL;