import React, { useEffect, useState } from "react";
import { getBugs, createBug, updateBugStatus } from "../api/api";
import BugForm from "../components/BugForm";
import BugList from "../components/BugList";

export default function Dashboard() {
const [bugs, setBugs] = useState([]);
const [q, setQ] = useState("");
const [statusFilter, setStatusFilter] = useState("");
const [severityFilter, setSeverityFilter] = useState("");
const [error, setError] = useState("");

const fetchBugs = async () => {
try {
    const params = {};
    if (q) params.q = q;
    if (statusFilter) params.status = statusFilter;
    if (severityFilter) params.severity = severityFilter;
    const data = await getBugs(params);
    setBugs(data);
} catch (e) {
    setError(e.message || JSON.stringify(e));
}
};

useEffect(() => { fetchBugs(); }, []);

const handleCreate = async (payload) => {
try {
    await createBug(payload);
    fetchBugs();
} catch (e) {
    setError(e.message || JSON.stringify(e));
}
};

const handleStatusChange = async (id, status) => {
try {
    await updateBugStatus(id, status);
    fetchBugs();
} catch (e) {
    setError(e.message || JSON.stringify(e));
}
};

return (
<div>
    <h2>Dashboard</h2>
    {error && <div style={{color:"red"}}>{error}</div>}
    <div style={{display:"flex", gap:10, marginBottom:10}}>
    <input placeholder="Search title" value={q} onChange={e=>setQ(e.target.value)} />
    <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
        <option value="">All statuses</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Closed</option>
    </select>
    <select value={severityFilter} onChange={e=>setSeverityFilter(e.target.value)}>
        <option value="">All severities</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
    </select>
    <button onClick={fetchBugs}>Apply</button>
    </div>

    <BugForm onCreate={handleCreate} />
    <BugList bugs={bugs} onStatusChange={handleStatusChange} />
</div>
);
}
