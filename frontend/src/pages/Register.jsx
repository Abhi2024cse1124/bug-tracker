import React, { useState } from "react";
import { register } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const nav = useNavigate();
const [err, setErr] = useState("");

const submit = async (e) => {
e.preventDefault();
try {
    const res = await register({ name, email, password });
    if (res.token) {
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    nav("/dashboard");
    } else {
    setErr(res.message || "Register failed");
    }
} catch (e) {
    setErr(e.message || JSON.stringify(e));
}
};

return (
<div style={{maxWidth:400}}>
    <h2>Register</h2>
    {err && <div style={{color:"red"}}>{err}</div>}
    <form onSubmit={submit}>
    <div><label>Name</label><br/><input value={name} onChange={e=>setName(e.target.value)} required/></div>
    <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} required/></div>
    <div><label>Password</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
    <button type="submit">Register</button>
    </form>
</div>
);
}
