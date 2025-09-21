import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/api";

export default function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const nav = useNavigate();
const [err, setErr] = useState("");

const submit = async (e) => {
e.preventDefault();
try {
    const res = await login({ email, password });
    if (res.token) {
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    nav("/dashboard");
    } else {
    setErr(res.message || "Login failed");
    }
} catch (e) {
    setErr(e.message || JSON.stringify(e));
}
};

return (
<div style={{maxWidth:400}}>
    <h2>Login</h2>
    {err && <div style={{color:"red"}}>{err}</div>}
    <form onSubmit={submit}>
    <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} required/></div>
    <div><label>Password</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
    <button type="submit">Login</button>
    </form>
</div>
);
}
