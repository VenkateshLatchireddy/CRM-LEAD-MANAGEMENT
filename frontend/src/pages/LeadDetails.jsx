import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getTokenFromStorage } from '../services/authService';
import { joinLeadRoom, leaveLeadRoom, getSocket } from '../context/SocketContext';

export default function LeadDetails({ leadId, onBack }) {
  const [lead, setLead] = useState(null);
  const [activities, setActivities] = useState([]);
  const [note, setNote] = useState('');

  async function load() {
    const t = getTokenFromStorage();
    const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/leads/${leadId}`, { headers: { Authorization: `Bearer ${t}` } });
    setLead(res.data.lead);
    setActivities(res.data.activities);
  }

  useEffect(() => {
    load();
    joinLeadRoom(leadId);
    const s = getSocket();
    s?.on('lead:activity:new', (act) => {
      setActivities(prev => [act, ...prev]);
    });
    return () => {
      leaveLeadRoom(leadId);
      s?.off('lead:activity:new');
    };
  }, [leadId]);

  async function addActivity(type='note') {
    const t = getTokenFromStorage();
    await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/leads/${leadId}/activities`, { type, content: note }, { headers: { Authorization: `Bearer ${t}` } });
    setNote('');
    // server emits activity; local optimistic update not required
  }

  if (!lead) return <div>Loading...</div>;

  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h3>{lead.name} — {lead.status}</h3>
      <div>{lead.company} | {lead.email} | {lead.phone}</div>

      <section>
        <h4>New Activity</h4>
        <textarea value={note} onChange={e=>setNote(e.target.value)} />
        <button onClick={()=>addActivity('note')}>Add Note</button>
      </section>

      <section>
        <h4>Activity Timeline</h4>
        {activities.map(a => (
          <div key={a.id} className="activity-row">
            <div><strong>{a.type}</strong> — {new Date(a.created_at).toLocaleString()}</div>
            <div>{a.content}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
