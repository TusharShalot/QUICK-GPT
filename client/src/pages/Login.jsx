import React, { useState } from 'react';
import { useApp, api } from '../context/AppContext.jsx';

export default function Login() {
  const { load, setError } = useApp();
  const [isNew, setIsNew] = useState(false);

  const submit = async e => {
    e.preventDefault();
    try {
      const { token } = await api(isNew ? '/register' : '/login', Object.fromEntries(new FormData(e.target)));
      localStorage.setItem('token', token);
      load();
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="login card" onSubmit={submit}>
      <h2>{isNew ? 'Sign up' : 'Log in'}</h2>
      {isNew && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength={6} required />
      <button className="primary">{isNew ? 'Create account' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'Have an account? Log in' : 'New here? Sign up'}
      </button>
    </form>
  );
}
