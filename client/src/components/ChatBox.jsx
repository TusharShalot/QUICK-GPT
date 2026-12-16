import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import Message from './Message.jsx';

function PromptBox() {
  const { pending, sendMessage } = useApp();
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text');
  const [publish, setPublish] = useState(false);

  const submit = async e => {
    e.preventDefault();
    const text = prompt.trim();
    if (!text || pending) return;
    setPrompt('');
    if (!await sendMessage({ prompt: text, mode, publish })) setPrompt(text);
  };

  return (
    <>
      {mode === 'image' && (
        <label className="publish">
          <input type="checkbox" checked={publish} onChange={e => setPublish(e.target.checked)} /> Publish to Community Images
        </label>
      )}
      <form className="composer" onSubmit={submit}>
        <select value={mode} onChange={e => setMode(e.target.value)} aria-label="Mode">
          <option value="text">Text</option>
          <option value="image">Image</option>
        </select>
        <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Type your prompt here..." />
        <button className="send" disabled={!!pending} aria-label="Send">➤</button>
      </form>
    </>
  );
}

export default function ChatBox() {
  const { chats, activeId, pending } = useApp();
  const bottom = useRef(null);
  const active = chats.find(c => c._id === activeId);
  const showPending = pending && pending.chatId === activeId;
  const messages = [
    ...(active?.messages || []),
    ...(showPending ? [{ role: 'user', content: pending.text, timestamp: Date.now() }] : []),
  ];

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [activeId, chats, pending]);

  return (
    <>
      <div className="messages">
        {!messages.length && <h2 className="center">Ask me anything.</h2>}
        {messages.map((m, i) => <Message key={m._id || i} message={m} />)}
        {showPending && <p>Thinking…</p>}
        <div ref={bottom} />
      </div>
      <PromptBox />
    </>
  );
}
