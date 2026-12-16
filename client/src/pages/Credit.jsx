import React, { useEffect, useState } from 'react';
import { useApp, api } from '../context/AppContext.jsx';

export default function Credit() {
  const { handle } = useApp();
  const [plans, setPlans] = useState({});
  useEffect(() => { api('/plans').then(setPlans).catch(handle); }, []);

  const buy = async plan => {
    try { location.href = (await api('/checkout', { plan })).url; } catch (e) { handle(e); }
  };

  return (
    <div className="page">
      <h2>Credit Plans</h2>
      <p>Text reply: 1 credit. Image: 2 credits.</p>
      <div className="grid">
        {Object.entries(plans).map(([key, p]) => (
          <div key={key} className="card plan">
            <h3>{p.name}</h3><h2>${p.price}</h2><p>{p.credits} credits</p>
            <button className="primary" onClick={() => buy(key)}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
