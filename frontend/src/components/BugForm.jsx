import React, { useState } from "react";

export default function BugForm({ onCreate }) {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [severity, setSeverity] = useState("Low");

const submit = (e) => {
e.preventDefault();
if (!title) return;
onCreate({ title, description, severity });
setTitle(""); setDescription(""); setSeverity("Low");
};

return (
<form onSubmit={submit} style={{marginBottom:20}}>
    <h3>Report Bug</h3>
    <div><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required/></div>
    <div><textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} /></div>
    <div>
    <label>Severity</label>
    <select value={severity} onChange={e=>setSeverity(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
    </select>
    </div>
    <button type="submit">Submit</button>
</form>
);
}
