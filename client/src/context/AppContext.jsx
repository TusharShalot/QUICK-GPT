import React, { createContext, useContext, useEffect, useState } from 'react';

export async function api(path, body, method = body ? 'POST' : 'GET') {
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || `Request failed (${res.status})`), { status: res.status });
  return data;
}

export function ago(date) {
  const s = (Date.now() - new Date(date)) / 1000;
  if (s < 60) return 'a few seconds ago';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));
  const [chats, setChats] = useState([]);
  const [activeId, setActiveId] = useState(localStorage.getItem('activeChat'));
  const [view, setView] = useState('chat');
  const [menu, setMenu] = useState(false);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark');

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null); setChats([]); setActiveId(null); setView('chat');
  };
  const handle = e => { if (e.status === 401) logout(); setError(e.message); };
  const open = next => { setView(next); setMenu(false); };

  const load = async () => {
    try {
      const sessionId = new URLSearchParams(location.search).get('session_id');
      if (sessionId) {
        await api('/checkout/confirm', { sessionId }).catch(e => setError(e.message));
        history.replaceState(null, '', '/');
      }
      setUser(await api('/me'));
      const list = await api('/chats');
      setChats(list);
      // Reopen the last chat, or the newest one
      setActiveId(id => (list.some(c => c._id === id) ? id : list[0]?._id || null));
    } catch (e) { handle(e); }
    setLoading(false);
  };

  const addChat = async () => {
    const chat = await api('/chats', {});
    setChats(list => [chat, ...list]);
    setActiveId(chat._id);
    return chat._id;
  };

  const newChat = async () => {
    try { await addChat(); open('chat'); } catch (e) { handle(e); }
  };

  const selectChat = id => { setActiveId(id); open('chat'); };

  const removeChat = async id => {
    if (!confirm('Delete this chat?')) return;
    try {
      await api(`/chats/${id}`, null, 'DELETE');
      setChats(list => list.filter(c => c._id !== id));
      setActiveId(current => (current === id ? null : current));
    } catch (e) { handle(e); }
  };

  // Returns false if sending failed, so the input can restore the prompt
  const sendMessage = async ({ prompt, mode, publish }) => {
    setPending({ text: prompt, chatId: activeId });
    let ok = true;
    try {
      const id = activeId || await addChat();
      setPending({ text: prompt, chatId: id });
      const updated = await api(`/chats/${id}/messages`, { prompt, mode, publish });
      setChats(list => [updated, ...list.filter(c => c._id !== id)]);
      setUser(await api('/me'));
    } catch (e) {
      ok = false;
      handle(e);
    }
    setPending(null);
    return ok;
  };

  useEffect(() => { if (localStorage.getItem('token')) load(); }, []);
  useEffect(() => {
    if (activeId) localStorage.setItem('activeChat', activeId);
    else localStorage.removeItem('activeChat');
  }, [activeId]);
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(''), 5000);
    return () => clearTimeout(t);
  }, [error]);

  const value = {
    user, loading, chats, activeId, view, menu, pending, error, dark,
    setMenu, setError, setDark, load, logout, handle, open,
    newChat, selectChat, removeChat, sendMessage,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

