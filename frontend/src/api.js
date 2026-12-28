import { API_URL, DASHBOARD_URL } from "./config";

const TOKEN_KEY = "pandey_token";
const USER_KEY = "pandey_user";

// free server idle hone par so jata hai, page khulte hi use jagao
export function wakeServer() {
  fetch(`${API_URL}/`).catch(() => {});
}

export async function authRequest(path, body) {
  let res;
  try {
    res = await fetch(`${API_URL}/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (err) {
    throw new Error("Unable to reach the server. It may be waking up, please try again in a minute.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

export function saveSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch (err) {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function goToDashboard() {
  const token = getToken();
  window.location.href = token
    ? `${DASHBOARD_URL}/#token=${encodeURIComponent(token)}`
    : DASHBOARD_URL;
}