import React, { useEffect, useState } from 'react';
import { getAll } from '../api';

export default function Timeline(){
  const [items, setItems] = useState([]);

  useEffect(()=>{
    (async ()=>{
      try{ const res = await getAll(); setItems(res.data); }catch(e){ setItems([]); }
    })();
  }, []);

  return (
    <div className="card">
      <h2>Timeline</h2>
      {items.length === 0 && <p>No moodboards yet.</p>}
      <div className="timeline">
        {items.map(it => (
          <div className="timeline-item" key={it._id} style={{ borderLeft: `6px solid ${it.color || '#ddd'}` }}>
            <div className="date">{new Date(it.date).toLocaleDateString()}</div>
            <div className="emojis">{(it.emojis||[]).join(' ')}</div>
            {it.imageUrl && <img src={it.imageUrl} alt="gif" />}
            <p>{it.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
