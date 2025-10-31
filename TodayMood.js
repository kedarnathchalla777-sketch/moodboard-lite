import React, { useEffect, useState } from 'react';
import { getToday } from '../api';

export default function TodayMood(){
  const [today, setToday] = useState(null);

  useEffect(()=>{
    (async ()=>{
      try{ const res = await getToday(); setToday(res.data); }catch(e){ setToday(null); }
    })();
  }, []);

  if (!today) return (
    <div className="card">
      <h2>No mood for today</h2>
      <p>Go to Create to add your MoodBoard for today.</p>
    </div>
  );

  return (
    <div className="card">
      <h2>Today's Mood</h2>
      <div className="mood-tile" style={{ background: today.color || '#fff' }}>
        <div className="emojis">{(today.emojis||[]).join(' ')}</div>
        {today.imageUrl && <img src={today.imageUrl} alt="gif" />}
        <p>{today.note}</p>
        <small>Created: {new Date(today.createdAt).toLocaleString()}</small>
      </div>
    </div>
  );
}
