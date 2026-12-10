import React, { useEffect, useMemo, useRef, useState } from 'react';
import './duo.css';

const SERVER = (import.meta.env.VITE_DUO_SERVER_URL || '').trim().replace(/^http/, 'ws').replace(/\/$/, '');
const STARTER = '#include <stdio.h>\n\nint main(void) {\n    // Write your solution here\n\n    return 0;\n}';
const normalize = value => String(value ?? '').replace(/\r/g, '').trim().split('\n').map(line => line.trim().replace(/\s+/g, ' ')).filter(Boolean).join('\n');

export default function Duo({ student = '', done = [], totalPrograms = 70, programs = [], details = {}, onBack }) {
  const [name, setName] = useState(student || '');
  const [roomInput, setRoomInput] = useState('');
  const [room, setRoom] = useState('');
  const [players, setPlayers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState('program');
  const [challengeId, setChallengeId] = useState(31);
  const [race, setRace] = useState(null);
  const [status, setStatus] = useState('Not connected');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState(STARTER);
  const [stdin, setStdin] = useState('17');
  const [output, setOutput] = useState('Choose a challenge and run your C code.');
  const [running, setRunning] = useState(false);
  const [verdict, setVerdict] = useState('');
  const ws = useRef(null);
  const chatEnd = useRef(null);

  const challenge = useMemo(() => programs.find(p => p.id === Number(race?.challengeId || challengeId)) || programs.find(p => p.id === Number(challengeId)) || programs[0], [programs, race?.challengeId, challengeId]);
  const challengeDetail = details?.[challenge?.id] || {};
  const raceActive = race?.mode === 'program' && race?.status === 'running';

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => () => { if (ws.current) ws.current.close(); }, []);
  useEffect(() => {
    if (challengeDetail.input !== undefined) setStdin(challengeDetail.input);
    setCode(STARTER); setOutput('Choose a challenge and run your C code.'); setVerdict('');
  }, [challenge?.id]);

  function send(type, payload = {}) {
    if (ws.current?.readyState === WebSocket.OPEN) ws.current.send(JSON.stringify({ type, ...payload }));
  }
  function connect(action) {
    setError('');
    if (!SERVER) { setError('Duo server URL is missing. Add VITE_DUO_SERVER_URL to your frontend Render service.'); return; }
    if (!name.trim()) { setError('Enter your display name first.'); return; }
    setBusy(true); setStatus('Connecting…');
    const socket = new WebSocket(SERVER); ws.current = socket;
    socket.onopen = () => socket.send(JSON.stringify({ type: action, name: name.trim(), code: roomInput.trim().toUpperCase() }));
    socket.onmessage = event => {
      let data; try { data = JSON.parse(event.data); } catch { return; }
      if (data.type === 'error') { setError(data.message); setBusy(false); setStatus('Not connected'); socket.close(); }
      if (data.type === 'joined') { setRoom(data.code); setPlayers(data.players || []); setMessages(data.messages || []); setRace(data.race || null); setStatus('Connected'); setBusy(false); }
      if (data.type === 'room') { setPlayers(data.players || []); setRace(data.race || null); }
      if (data.type === 'chat') setMessages(old => [...old, data.message].slice(-150));
      if (data.type === 'race') { setRace(data.race); setVerdict(''); setOutput('Race challenge is ready. Write your solution and run it.'); }
      if (data.type === 'system') setMessages(old => [...old, data.message].slice(-150));
      if (data.type === 'left') { setPlayers(data.players || []); setStatus('Friend disconnected'); }
    };
    socket.onerror = () => { setError('Could not connect to the Duo server. Check the Render service URL.'); setBusy(false); setStatus('Connection error'); };
    socket.onclose = () => { setBusy(false); if (room) setStatus('Disconnected'); };
  }
  function leave() { send('leave'); ws.current?.close(); ws.current = null; setRoom(''); setPlayers([]); setRace(null); setStatus('Not connected'); }
  function postMessage(e) { e.preventDefault(); const text = draft.trim(); if (!text) return; send('chat', { text }); setDraft(''); }
  function startRace(e) {
    e.preventDefault();
    if (players.length !== 2) { setError('Both friends must be in the room before starting a race.'); return; }
    const selected = programs.find(p => p.id === Number(challengeId));
    send('startRace', { mode, challengeId: Number(challengeId), title: mode === 'program' ? selected?.title : 'Full syllabus race', progress: done.length, total: totalPrograms });
    setError('');
  }
  async function compileCode() {
    if (!code.trim()) { setOutput('Editor is empty. Write your C program first.'); return null; }
    setRunning(true); setVerdict(''); setOutput('Connecting to C compiler…');
    try {
      const listRes = await fetch('https://wandbox.org/api/list.json', { headers: { Accept: 'application/json' } });
      if (!listRes.ok) throw new Error(`Compiler list returned ${listRes.status}`);
      const compilers = await listRes.json();
      const gcc = compilers.filter(item => String(item.language || '').toLowerCase() === 'c' && /^gcc/i.test(item.name || ''));
      if (!gcc.length) throw new Error('No GCC compiler is currently available.');
      const compiler = gcc.find(item => !/(head|snapshot|trunk)/i.test(item.name)) || gcc[0];
      const response = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ compiler: compiler.name, code, stdin, save: false })
      });
      if (!response.ok) throw new Error(`Compiler returned ${response.status}`);
      const result = await response.json();
      const actual = String(result.program_output || '').trim();
      const pieces = [];
      if (result.compiler_error) pieces.push(`COMPILE ERROR\n${result.compiler_error}`);
      if (result.compiler_output) pieces.push(result.compiler_output);
      if (actual) pieces.push(actual);
      if (result.program_error) pieces.push(`RUNTIME ERROR\n${result.program_error}`);
      if (result.compiler_message) pieces.push(result.compiler_message);
      if (result.program_message) pieces.push(result.program_message);
      const ok = String(result.status) === '0' && !result.compiler_error && !result.program_error;
      setOutput(pieces.join('\n').trim() || (ok ? 'Program executed with no output.' : `Execution failed (status ${result.status ?? 'unknown'}).`));
      return { ok, actual };
    } catch (err) {
      setOutput(`Compiler connection failed: ${err.message}`);
      return null;
    } finally { setRunning(false); }
  }
  async function runCode() { await compileCode(); }
  async function submitCode() {
    if (!raceActive || running) return;
    const result = await compileCode();
    if (!result) return;
    const expected = challengeDetail.output;
    if (!result.ok) { setVerdict('Compile or runtime error. Fix your code and try again.'); return; }
    if (expected === undefined || normalize(result.actual) !== normalize(expected)) {
      setVerdict(`Sample test not passed. Expected output:\n${expected ?? 'No sample output configured for this program.'}`);
      return;
    }
    setVerdict('Sample test passed! Sending your result to the room…');
    send('submitCode', { challengeId: challenge.id, passed: true, output: result.actual });
  }
  function finishSyllabus() { send('finishRace', { progress: done.length, total: totalPrograms }); }

  return <main className="wrap duo-page">
    <button className="back" onClick={onBack}>← Back to C QUEST</button>
    <header className="duo-hero"><span className="eyebrow">REAL-TIME FRIEND MODE</span><h1>C QUEST <em>DUO</em></h1><p>Learn Together. Win Together. 🚀</p><div className="duo-pills"><span>01 · ROOM CODE</span><span>02 · LIVE CHAT</span><span>03 · LIVE CODING RACE</span></div></header>
    {!room ? <section className="duo-connect panel"><div><span className="duo-kicker">PRIVATE STUDY ROOM</span><h2>Bring your study partner in.</h2><p>Create a room and share its code, or join your friend's room. Only two players can join.</p></div><label>YOUR DISPLAY NAME<input value={name} maxLength={24} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label><div className="duo-connect-actions"><button className="primary" disabled={busy} onClick={()=>connect('create')}>{busy?'Connecting…':'＋ Create room'}</button><div className="duo-join"><input value={roomInput} maxLength={6} onChange={e=>setRoomInput(e.target.value.toUpperCase())} placeholder="6-digit room code"/><button className="secondary" disabled={busy||roomInput.trim().length<4} onClick={()=>connect('join')}>Join room →</button></div></div>{error&&<p className="duo-error">{error}</p>}<small className="duo-muted">No account required · Use a nickname only · Room chat is temporary</small></section> : <>
      <div className="duo-roombar panel"><div><span className="duo-kicker">YOUR ROOM CODE</span><strong className="room-code">{room}</strong><small>Share this code with one friend.</small></div><button className="secondary" onClick={()=>navigator.clipboard?.writeText(room)}>Copy code</button><span className="live-status"><i/> {status}</span><button className="duo-leave" onClick={leave}>Leave room</button></div>
      <div className="duo-grid"><section className="panel duo-players"><div className="duo-section-head"><div><span className="duo-kicker">STUDY SQUAD</span><h2>Players <small>{players.length}/2</small></h2></div><span className="live-tag">● LIVE</span></div>
        {[0,1].map(slot=>{const p=players[slot];return <div className="player-slot" key={slot}><span className="player-avatar">{p?.name?.slice(0,1)?.toUpperCase()||'+'}</span><div><b>{p?.name||'Waiting for friend…'}</b><small>{p?'Connected · Ready to learn':'Share the room code to invite'}</small></div><span className={p?'online-dot':'waiting-dot'}/></div>;})}
        <div className="duo-race-box"><span className="duo-kicker">CHOOSE YOUR CHALLENGE</span><form onSubmit={startRace}><div className="duo-mode"><button type="button" className={mode==='program'?'selected':''} onClick={()=>setMode('program')}>⚡ Program race</button><button type="button" className={mode==='syllabus'?'selected':''} onClick={()=>setMode('syllabus')}>🏁 Syllabus race</button></div>{mode==='program'&&<label>SELECT PROGRAM<select value={challengeId} onChange={e=>setChallengeId(Number(e.target.value))}>{programs.map(p=><option key={p.id} value={p.id}>{String(p.id).padStart(2,'0')} · {p.title}</option>)}</select></label>}<button className="primary" disabled={players.length!==2}>Start {mode==='program'?'program':'syllabus'} race →</button></form>
          {race&&<div className="race-live"><b>{race.title||'DUO RACE'} · {race.status==='finished'?'FINISHED':'IN PROGRESS'}</b><p>{race.status==='finished'?`Winner: ${race.winner||'Tie'}`:race.mode==='program'?'Both players: solve the same C challenge below.':'Complete programs and report your progress below.'}</p>{race.mode==='syllabus'&&race.status==='running'&&<button className="primary" onClick={finishSyllabus}>Update my syllabus progress</button>}{race.results?.map(r=><small key={r.name}>{r.name}: {r.passed?'Correct submission ✓':`${r.progress??0}/${r.total??totalPrograms}`}</small>)}</div>}
        </div>
      </section>
      <section className="panel duo-chat"><div className="duo-section-head"><div><span className="duo-kicker">STUDY CHAT</span><h2>Talk & help each other</h2></div><span className="chat-lock">ROOM ONLY</span></div><div className="chat-feed">{messages.length===0&&<div className="chat-empty">No messages yet.<br/>Say hello or share a hint to get started.</div>}{messages.map((m,i)=><div key={`${m.at||i}-${i}`} className={m.system?'chat-system':'chat-message'}>{m.system?<span>{m.text}</span>:<><b>{m.name}</b><p>{m.text}</p><small>{new Date(m.at||Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</small></>}</div>)}<div ref={chatEnd}/></div><form className="chat-compose" onSubmit={postMessage}><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={500} placeholder="Type a message or hint…"/><button className="primary" disabled={!draft.trim()}>Send ↑</button></form></section></div>
      {race?.mode==='program'&&<section className="panel duo-workspace"><div className="duo-section-head"><div><span className="duo-kicker">LIVE PROGRAM RACE · {race.status==='finished'?'COMPLETED':'CODING ARENA'}</span><h2>{challenge?.title || race.title}</h2></div><span className="live-tag">{race.status==='finished'?`WINNER · ${race.winner}`:'SAME QUESTION FOR BOTH PLAYERS'}</span></div>
        <div className="duo-problem"><span className="duo-kicker">PROBLEM</span><h3>{challenge?.title}</h3><p>{challenge?.description || 'Write a C program that solves this challenge.'}</p><div className="duo-samples"><div><b>Sample input</b><pre>{challengeDetail.input || '(no input)'}</pre></div><div><b>Expected sample output</b><pre>{challengeDetail.output || 'Output should match the problem requirement.'}</pre></div></div></div>
        <div className="duo-editor-head"><b>YOUR C CODE</b><span>Language: C · GCC</span></div><textarea className="duo-code-editor" spellCheck="false" value={code} onChange={e=>setCode(e.target.value)} aria-label="C code editor" disabled={race.status==='finished'}/>
        <label className="duo-stdin-label">CUSTOM INPUT<textarea value={stdin} onChange={e=>setStdin(e.target.value)} rows={2} placeholder="Enter program input"/></label>
        <div className="duo-code-actions"><button className="secondary" disabled={running} onClick={runCode}>{running?'Running…':'▶ Run Code'}</button><button className="primary" disabled={running||!raceActive} onClick={submitCode}>{running?'Checking…':'✓ Submit solution'}</button></div>
        <div className="duo-output"><b>COMPILER OUTPUT</b><pre>{output}</pre>{verdict&&<p className={verdict.startsWith('Sample test passed')?'duo-verdict-ok':'duo-verdict-bad'}>{verdict}</p>}</div>
        <p className="duo-muted">Submission checks the configured sample test case. This is a first version; hidden test cases and server-side compilation are not yet implemented.</p>
      </section>}
      <p className="duo-footnote">Be kind, share hints, and learn together. Do not share passwords, phone numbers or other personal information in room chat.</p>
    </>}
    <footer>C QUEST DUO · LEARN TOGETHER. WIN TOGETHER.</footer>
  </main>;
}
