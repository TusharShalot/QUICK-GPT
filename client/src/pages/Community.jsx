import React, { useEffect, useState } from 'react';
import { useApp, api } from '../context/AppContext.jsx';

export default function Community() {
  const { handle } = useApp();
  const [images, setImages] = useState([]);
  useEffect(() => { api('/community').then(setImages).catch(handle); }, []);

  return (
    <div className="page">
      <h2>Community Images</h2>
      {!images.length && <p>No published images yet.</p>}
      <div className="grid">
        {images.map(i => (
          <figure key={i._id}><img src={i.url} alt="" /><figcaption>by {i.userName}</figcaption></figure>
        ))}
      </div>
    </div>
  );
}
