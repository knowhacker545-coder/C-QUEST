import React, { useEffect, useRef, useState } from 'react';
import './duo.css';

const SERVER = (import.meta.env.VITE_DUO_SERVER_URL || '').trim().replace(/^http/, 'ws').replace(/\/$/, '');

export default function Duo({ student = '', done = [], totalPrograms = 70, onBack }) {
  const [name, setName] = useState(student || '');
  const [roomInput, setRoomInput] = useState('');
  const [room, setRoom] = useState('');
  const [players, setPlayers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState('program');
  const [programTitle, setProgramTitle] = useState('');
  const [race, setRace] = useState(null);
  const [status, setStatus] = useState('Not connected');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const ws = useRef(null);
  const chatEnd = useRef(null);

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => () => { if (ws.current) ws.current.close(); }, []);

  function send(type, payload = {}) {
    if (ws.current?.readyState === WebSocket.OPEN) ws.current.send(JSON.stringify({ type, ...payload }));
  }
  function connect(action) {
    setError('');
    if (!SERVER) { setError('Duo server URL abhi set nahi hai. Setup instructions follow karke Render URL add karo.'); return; }
    if (!name.trim()) { setError('Pehle apna display name enter karo.'); return; }
    setBusy(true); setStatus('Connecting…');
    const socket = new WebSocket(SERVER);
    ws.current = socket;
    socket.onopen = () => socket.send(JSON.stringify({ type: action, name: name.trim(), code: roomInput.trim().toUpperCase() }));
    socket.onmessage = event => {
      let data; try { data = JSON.parse(event.data); } catch { return; }
      if (data.type === 'error') { setError(data.message); setBusy(false); setStatus('Not connected'); socket.close(); }
      if (data.type === 'joined') { setRoom(data.code); setPlayers(data.players || []); setMessages(data.messages || []); setRace(data.race || null); setStatus('Connected'); setBusy(false); }
      if (data.type === 'room') { setPlayers(data.players || []); setRace(data.race || null); }
      if (data.type === 'chat') setMessages(old => [...old, data.message].slice(-150));
      if (data.type === 'race') setRace(data.race);
      if (data.type === 'system') setMessages(old => [...old, data.message].slice(-150));
      if (data.type === 'left') { setPlayers(data.players || []); setStatus('Friend disconnected'); }
    };
    socket.onerror = () => { setError('Server se connection nahi ho paaya. URL aur Render service check karo.'); setBusy(false); setStatus('Connection error'); };
    socket.onclose = () => { setBusy(false); if (room) setStatus('Disconnected'); };
  }
  function leave() { send('leave'); ws.current?.close(); ws.current = null; setRoom(''); setPlayers([]); setRace(null); setStatus('Not connected'); }
  function postMessage(e) { e.preventDefault(); const text = draft.trim(); if (!text) return; send('chat', { text }); setDraft(''); }
  function startRace(e) { e.preventDefault(); if (players.length !== 2) { setError('Race start karne ke liye dono friends room mein hone chahiye.'); return; } send('startRace', { mode, title: programTitle.trim() || 'Current program', progress: done.length, total: totalPrograms }); }
  function finishRace() { send('finishRace', { progress: done.length, total: totalPrograms }); }

  return <main className="wrap duo-page">
    <button className="back" onClick={onBack}>← Back to C QUEST</button>
    <header className="duo-hero"><span className="eyebrow">REAL-TIME FRIEND MODE</span><h1>C QUEST <em>DUO</em></h1><p>Learn Together. Win Together. 🚀</p><div className="duo-pills"><span>01 · ROOM CODE</span><span>02 · LIVE CHAT</span><span>03 · FRIEND RACE</span></div></header>
    {!room ? <section className="duo-connect panel"><div><span className="duo-kicker">PRIVATE STUDY ROOM</span><h2>Bring your study partner in.</h2><p>Create a room and share its code, or join your friend's room. Only two players can join.</p></div><label>YOUR DISPLAY NAME<input value={name} maxLength={24} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label><div className="duo-connect-actions"><button className="primary" disabled={busy} onClick={()=>connect('create')}>{busy?'Connecting…':'＋ Create room'}</button><div className="duo-join"><input value={roomInput} maxLength={6} onChange={e=>setRoomInput(e.target.value.toUpperCase())} placeholder="6-digit room code"/><button className="secondary" disabled={busy||roomInput.trim().length<4} onClick={()=>connect('join')}>Join room →</button></div></div>{error&&<p className="duo-error">{error}</p>}<small className="duo-muted">No account required · Use a nickname only · Room chat is temporary</small></section> : <>
      <div className="duo-roombar panel"><div><span className="duo-kicker">YOUR ROOM CODE</span><strong className="room-code">{room}</strong><small>Share this code with one friend.</small></div><button className="secondary" onClick={()=>navigator.clipboard?.writeText(room)}>Copy code</button><span className="live-status"><i/> {status}</span><button className="duo-leave" onClick={leave}>Leave room</button></div>
      <div className="duo-grid"><section className="panel duo-players"><div className="duo-section-head"><div><span className="duo-kicker">STUDY SQUAD</span><h2>Players <small>{players.length}/2</small></h2></div><span className="live-tag">● LIVE</span></div>{[0,1].map((slot)=>{const p=players[slot];return <div className="player-slot" key={slot}><span className="player-avatar">{p?.name?.slice(0,1)?.toUpperCase()||'+'}</span><div><b>{p?.name||'Waiting for friend…'}</b><small>{p?'Connected · Ready to learn':'Share the room code to invite'}</small></div><span className={p?'online-dot':'waiting-dot'}/></div>;})}<div className="duo-race-box"><span className="duo-kicker">CHOOSE YOUR CHALLENGE</span><form onSubmit={startRace}><div className="duo-mode"><button type="button" className={mode==='program'?'selected':''} onClick={()=>setMode('program')}>⚡ Program race</button><button type="button" className={mode==='syllabus'?'selected':''} onClick={()=>setMode('syllabus')}>🏁 Syllabus race</button></div>{mode==='program'&&<label>PROGRAM / TOPIC<input value={programTitle} onChange={e=>setProgramTitle(e.target.value)} placeholder="e.g. Prime number"/></label>}<button className="primary" disabled={players.length!==2}>Start {mode==='program'?'program':'syllabus'} race →</button></form>{race&&<div className="race-live"><b>{race.title||'DUO RACE'} · {race.status==='finished'?'FINISHED':'IN PROGRESS'}</b><p>{race.status==='finished'?`Winner: ${race.winner||'Tie'}`:'Race started! Finish your challenge and report it here.'}</p><button className="primary" onClick={finishRace}>I finished first / Update progress</button>{race.results?.map(r=><small key={r.name}>{r.name}: {r.progress??0}/{r.total??totalPrograms}</small>)}</div>}</div></section>
      <section className="panel duo-chat"><div className="duo-section-head"><div><span className="duo-kicker">STUDY CHAT</span><h2>Talk & help each other</h2></div><span className="chat-lock">ROOM ONLY</span></div><div className="chat-feed">{messages.length===0&&<div className="chat-empty">No messages yet.<br/>Say hello or share a hint to get started.</div>}{messages.map((m,i)=><div key={`${m.at||i}-${i}`} className={m.system?'chat-system':'chat-message'}>{m.system?<span>{m.text}</span>:<><b>{m.name}</b><p>{m.text}</p><small>{new Date(m.at||Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</small></>}</div>)}<div ref={chatEnd}/></div><form className="chat-compose" onSubmit={postMessage}><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={500} placeholder="Type a message or hint…"/><button className="primary" disabled={!draft.trim()}>Send ↑</button></form></section></div>
      <p className="duo-footnote">Be kind, share hints, and learn together. Do not share passwords, phone numbers or other personal information in room chat.</p>
    </>}
    <footer>C QUEST DUO · LEARN TOGETHER. WIN TOGETHER.</footer>
  </main>;
}
