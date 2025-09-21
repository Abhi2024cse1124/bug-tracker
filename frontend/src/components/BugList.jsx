import React from "react";

export default function BugList({ bugs, onStatusChange }) {
return (
<div>
    <h3>Reported Bugs</h3>
    {bugs.length === 0 && <div>No bugs found</div>}
    <ul>
    {bugs.map(b => (
        <li key={b._id} style={{border:"1px solid #ccc", padding:10, marginBottom:10}}>
        <div><strong>{b.title}</strong> ({b.severity})</div>
        <div>{b.description}</div>
        <div>Reporter: {b.reporter?.name || "You"}</div>
        <div>
            Status:
            <select value={b.status} onChange={(e)=>onStatusChange(b._id, e.target.value)}>
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
            </select>
        </div>
        </li>
    ))}
    </ul>
</div>
);
}
