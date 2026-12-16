import React from 'react';
import { useApp } from './context/AppContext.jsx';
import SideBar from './components/SideBar.jsx';
import ChatBox from './components/ChatBox.jsx';
import Login from './pages/Login.jsx';
import Loading from './pages/Loading.jsx';
import Community from './pages/Community.jsx';
import Credit from './pages/Credit.jsx';
import './App.css';

const PAGES = { chat: ChatBox, community: Community, credits: Credit };

export default function App() {
  const { user, loading, view, menu, setMenu, error } = useApp();
  if (loading) return <Loading />;

  const toast = error && <div className="toast" role="alert">❌ {error}</div>;
  if (!user) return <>{toast}<Login /></>;

  const Page = PAGES[view];
  return (
    <div className="app">
      {toast}
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
      <SideBar />
      <main><Page /></main>
    </div>
  );
}
