import React, { useEffect, useState } from 'react';
import { createMood, getToday } from '../api';
import { Picker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';

export default function MoodboardForm(){
  const [today, setToday] = useState(null);
  const [emojis, setEmojis] = useState([]);
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('#ffcc00');
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  useEffect(()=>{
    (async ()=>{
      try{ const res = await getToday(); setToday(res.data); }catch(e){}
    })();
  }, []);

  async function onSubmit(e){
    e.preventDefault();
    try{
      const res = await createMood({ emojis, imageUrl, color, note });
      setMsg('Moodboard created!');
      setToday(res.data);
    }catch(err){
      setMsg(err.response?.data?.msg || 'Failed to create mood');
    }
  }

  function addEmoji(e){
    setEmojis(prev => [...prev, e.native]);
  }

  if (today) return (
    <div className="card">
      <h2>You already created today's mood</h2>
      <div className="mood-tile" style={{ background: today.color || '#fff' }}>
        <div className="emojis">{(today.emojis||[]).join(' ')}</div>
        {today.imageUrl && <img src={today.imageUrl} alt="gif" />}
        <p>{today.note}</p>
      </div>
      <p>Come back tomorrow to create a new one.</p>
    </div>
  );

  return (
    <div className="card">
      <h2>Create Moodboard</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label>Emojis</label>
          <div className="emoji-row">
            {emojis.map((em, i) => <span key={i} className="emoji">{em}</span>)}
            <button type="button" onClick={()=>setShowPicker(s=>!s)}>Pick</button>
            {showPicker && <Picker onSelect={addEmoji} />}
          </div>
        </div>

        <div>
          <label>Image/GIF URL</label>
          <input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="https://..." />
        </div>

        <div>
          <label>Color theme</label>
          <input type="color" value={color} onChange={e=>setColor(e.target.value)} />
        </div>

        <div>
          <label>Note (max 200 chars)</label>
          <textarea value={note} onChange={e=>setNote(e.target.value)} maxLength={200}></textarea>
        </div>

        <button>Create</button>
      </form>
      {msg && <p className="info">{msg}</p>}
    </div>
  );
}
