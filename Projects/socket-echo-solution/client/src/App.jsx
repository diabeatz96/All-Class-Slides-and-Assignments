// SOLUTION: Echo Chamber client, all TODOs done plus the typing bonus.
import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = 'http://localhost:3001';

export default function App() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [count, setCount] = useState(0);
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState('');
  const [joinedAs, setJoinedAs] = useState('');
  const [text, setText] = useState('');
  const [typing, setTyping] = useState('');

  useEffect(() => {
    const socket = io(SERVER_URL);
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    // TODO 3
    socket.on('count', n => setCount(n));

    // TODO 1/2: functional form, so we never append to a stale array.
    socket.on('chat', msg => {
      setMessages(m => [...m, msg]);
      setTyping('');
    });

    // BONUS: show "X is typing..." and clear it after 1.5 seconds of quiet.
    let timer;
    socket.on('typing', who => {
      setTyping(who);
      clearTimeout(timer);
      timer = setTimeout(() => setTyping(''), 1500);
    });

    return () => {
      clearTimeout(timer);
      socket.disconnect();
    };
  }, []);

  // TODO 4
  function join(e) {
    e.preventDefault();
    if (!name) return;
    socketRef.current.emit('hello', name);
    setJoinedAs(name);
  }

  function send() {
    if (!text) return;
    // TODO 1
    socketRef.current.emit('chat', text);
    setText('');
  }

  function onType(e) {
    setText(e.target.value);
    socketRef.current.emit('typing'); // BONUS
  }

  return (
    <div>
      <h1>The Echo Chamber</h1>
      <p>
        <span className={connected ? 'dot on' : 'dot'} />
        {connected ? 'connected' : 'disconnected'}
        <span className="muted"> · {count} connected</span>
      </p>

      <form onSubmit={join}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        <button>Join</button>
        {joinedAs && <span className="muted"> You are {joinedAs}</span>}
      </form>

      <div className="card">
        <input value={text} onChange={onType}
               onKeyDown={e => e.key === 'Enter' && send()} placeholder="Say something" />
        <button onClick={send}>Send</button>
        {typing && <p className="system">{typing} is typing...</p>}
        <ul>
          {messages.map((m, i) => (
            <li key={i}><strong>{m.name ?? 'anon'}:</strong> {m.text ?? String(m)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
