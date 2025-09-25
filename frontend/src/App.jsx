import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Leads from './pages/Leads';
import LeadDetails from './pages/LeadDetails';
import { initSocket, getSocket } from './context/SocketContext';
import { getTokenFromStorage, setTokenToStorage } from './services/authService';

function App() {
  const [token, setToken] = useState(getTokenFromStorage());
  const [page, setPage] = useState('leads');
  const [selectedLead, setSelectedLead] = useState(null);

  useEffect(() => {
    if (token) initSocket(token);
  }, [token]);

  if (!token) {
    return <Login onLogin={(t)=>{ setTokenToStorage(t); setToken(t); }} />;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>CRM</h1>
        <div>
          <button onClick={()=>{ setPage('leads'); }}>Leads</button>
          <button onClick={()=>{ setToken(null); setTokenToStorage(null); }}>Logout</button>
        </div>
      </header>

      <main>
        {page === 'leads' && <Leads onOpen={(lead)=>{ setSelectedLead(lead); setPage('lead'); }} />}
        {page === 'lead' && selectedLead && <LeadDetails leadId={selectedLead.id} onBack={()=>setPage('leads')} />}
      </main>
    </div>
  );
}

export default App;
