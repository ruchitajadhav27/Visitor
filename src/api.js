const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "https://visitor-backend-j21n.onrender.com" ;

export default API_URL;