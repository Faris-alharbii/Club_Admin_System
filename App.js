import React, { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login');

  return (
    <>
      {!currentUser && view === 'login' && <Login setUser={setCurrentUser} setView={setView} />}
      {!currentUser && view === 'signup' && <Signup setView={setView} />}
      {currentUser && <Dashboard user={currentUser} />}
    </>
  );
}