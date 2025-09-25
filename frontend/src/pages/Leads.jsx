import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getTokenFromStorage } from '../services/authService';
import { getSocket } from '../context/SocketContext';

export default function Leads({ onOpen }) {
  const [leads, setLeads] = useState([]);

  async function load() {
    const t = getTokenFromStorage();
    const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/leads`, { headers: { Authorization: `Bearer ${t}` } });
    setLeads(res.data);
  }

  useEffect(() => {
    load();
    const s = getSocket();
    if (!s) return;
    s.on('lead:created', load);
    s.on('lead:updated', load);
    s.on('lead:assigned', load);
    return () => {
      s?.off('lead:created', load);
      s?.off('lead:updated', load);
      s?.off('lead:assigned', load);
    };
  }, []);

  return (
    <div className="leads-page">
      <h2>Leads</h2>
      <button onClick={load}>Refresh</button>
      <div className="leads-list">
        {leads.map(l => (
          <div className="lead-card" key={l.id}>
            <div><strong>{l.name}</strong> ({l.status})</div>
            <div>{l.company}</div>
            <div>
              <button onClick={()=>onOpen(l)}>Open</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
