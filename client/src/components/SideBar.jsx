import React, { useState } from 'react';
import { useApp, ago } from '../context/AppContext.jsx';

function Brand() {
  return (
    <div className="brand">
      <span className="logo">✨</span>
      <div><h1>QuickChat</h1><small>Intelligent AI Assistant</small></div>
    </div>
  );
}

function ChatList({ search }) {
  const { chats, activeId, selectChat, removeChat } = useApp();
  const query = search.toLowerCase();
  const matches = chats.filter(c =>
    (c.name + ' ' + c.messages.map(m => (m.isImage ? '' : m.content)).join(' ')).toLowerCase().includes(query));

  return (
    <div className="chat-list">
      {matches.map(c => (
        <div key={c._id} className={`card row ${c._id === activeId ? 'selected' : ''}`}>
          <button className="chat-title" onClick={() => selectChat(c._id)}>
            <span>{c.name}</span><small>{ago(c.updatedAt)}</small>
          </button>
          <button onClick={() => removeChat(c._id)} aria-label="Delete chat">🗑</button>
        </div>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { dark, setDark } = useApp();
  return (
    <label className="card row">
      ☀ Dark Mode
      <input type="checkbox" className="switch" checked={dark} onChange={e => setDark(e.target.checked)} />
    </label>
  );
}

export default function SideBar() {
  const { user, menu, newChat, open, logout } = useApp();
  const [search, setSearch] = useState('');

  return (
    <aside className={`sidebar ${menu ? 'open' : ''}`}>
      <Brand />
      <button className="primary" onClick={newChat}>＋ New Chat</button>
      <input placeholder="🔍 Search conversations" value={search} onChange={e => setSearch(e.target.value)} />
      <p>Recent Chats</p>
      <ChatList search={search} />
      <button className="card" onClick={() => open('community')}>🖼 Community Images</button>
      <button className="card" onClick={() => open('credits')}>
        💎 Credits : {user.credits}<small>Purchase credits to use QuickChat</small>
      </button>
      <ThemeToggle />
      <div className="card row">
        <span>👤 {user.name}</span>
        <button onClick={logout}>Log out</button>
      </div>
    </aside>
  );
}
