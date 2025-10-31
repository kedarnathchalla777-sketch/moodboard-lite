import React, { useState } from 'react';
import { signup } from '../api';
import { setAuth } from '../auth';

export default function Signup(){
  const [form, setForm] = useState({ name: '', email: '', password: ''});
  const [msg, setMsg] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    try{
      const res = await signup(form);
      setAuth(res.data.token, res.data.user);
      window.location.href = '/';
    }catch(err){
      setMsg(err.response?.data?.msg || 'Signup failed');
    }
  }

  return (
    <div className="card">
      <h2>Signup</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} required />
        <button>Signup</button>
      </form>
      {msg && <p className="error">{msg}</p>}
    </div>
  );
}
