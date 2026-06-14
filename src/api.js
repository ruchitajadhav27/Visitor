const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "https://visitor-backend-j21n.onrender.com";

// Keep Render free-tier backend awake — use no-cors to avoid CORS block on ping
if (window.location.hostname !== "localhost") {
  const ping = () => fetch(`${API_URL}/api/auth/login`, { method: "GET", mode: "no-cors" }).catch(() => {});
  ping();
  setInterval(ping, 4 * 60 * 1000);
}

export default API_URL;