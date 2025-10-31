import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import MoodboardForm from './components/MoodboardForm';
import TodayMood from './components/TodayMood';
import Timeline from './components/Timeline';
import { isAuthenticated, clearAuth, getUser } from './auth';

function PrivateRoute({ children }){
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

export default function App(){
  const user = getUser();
  return (
    <div className="app">
      <header>
        <h1>MoodBoard Lite</h1>
        <nav>
          <Link to="/">Today</Link>
          <Link to="/create">Create</Link>
          <Link to="/timeline">Timeline</Link>
          {user ? (
            <><span className="user">{user.name}</span>
            <button onClick={() => { clearAuth(); window.location.href = '/login'; }}>Logout</button></>
          ) : (
            <><Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link></>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<PrivateRoute><TodayMood/></PrivateRoute>} />
          <Route path="/create" element={<PrivateRoute><MoodboardForm/></PrivateRoute>} />
          <Route path="/timeline" element={<PrivateRoute><Timeline/></PrivateRoute>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </main>
    </div>
  );
}
