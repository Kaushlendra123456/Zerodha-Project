const TOKEN_KEY = "pandey_token";

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

// Frontend se aaye URL (#token=...) se token nikaal ke save karta hai
export function captureTokenFromUrl() {
  const hash = window.location.hash;
  if (hash.startsWith("#token=")) {
    const token = decodeURIComponent(hash.slice("#token=".length));
    if (token) localStorage.setItem(TOKEN_KEY, token);
    // token ko address bar se hata do
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Logout / session expire: dono jagah frontend ke /logout par bhejo
export function logoutToFrontend() {
  clearToken();
  window.location.href = `${FRONTEND_URL}/logout`;
}