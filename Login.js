import React, { useState } from 'react';
import { login } from '../api';
import { setAuth } from '../auth';

export default function Login(){
  const [form, setForm] = useState({ email: '', password: ''});
  const [msg, setMsg] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    try{
      const res = await login(form);
      setAuth(res.data.token, res.data.user);
      window.location.href = '/';
    }catch(err){
      setMsg(err.response?.data?.msg || 'Login failed');
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} required />
        <button>Login</button>
      </form>
      {msg && <p className="error">{msg}</p>}
    </div>
  );
}
