import { io } from 'socket.io-client';

let socket;

export function initSocket(token) {
  const url = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  socket = io(url, { auth: { token }, autoConnect: true });
  socket.on('connect', ()=>console.log('socket connected', socket.id));
  return socket;
}
export function getSocket() { return socket; }

export function joinLeadRoom(leadId) {
  socket?.emit('join:lead', { leadId });
}
export function leaveLeadRoom(leadId) {
  socket?.emit('leave:lead', { leadId });
}
