const API = (endpoint) => `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api${endpoint}`;

export const register = (data) => fetch(API("/auth/register"), {
method: "POST",
headers: {"Content-Type":"application/json"},
body: JSON.stringify(data)
}).then(r => r.json());

export const login = (data) => fetch(API("/auth/login"), {
method: "POST",
headers: {"Content-Type":"application/json"},
body: JSON.stringify(data)
}).then(r => r.json());

const authFetch = (url, options = {}) => {
const token = localStorage.getItem("token");
return fetch(url, {
headers: {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
},
...options
}).then(async r => {
if (!r.ok) {
    const text = await r.json().catch(() => ({}));
    throw text;
}
return r.json();
});
};

export const createBug = (payload) => authFetch(API("/bugs"), { method: "POST", body: JSON.stringify(payload) });
export const getBugs = (params = {}) => {
const query = new URLSearchParams(params).toString();
return authFetch(API(`/bugs${query ? "?" + query : ""}`));
};
export const updateBugStatus = (id, status) => authFetch(API(`/bugs/${id}/status`), { method: "PATCH", body: JSON.stringify({ status }) });
