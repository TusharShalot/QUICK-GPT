import React from 'react';
import { ago } from '../context/AppContext.jsx';

export default function Message({ message }) {
  return (
    <div className={`bubble ${message.role}`}>
      {message.isImage
        ? <img src={message.content} alt="Generated" />
        : <div className="bubble-text">{message.content}</div>}
      <small>{ago(message.timestamp)}</small>
    </div>
  );
}
