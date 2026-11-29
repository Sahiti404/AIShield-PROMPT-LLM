import { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const handleLoginSuccess = (authenticatedName) => {
    setUsername(authenticatedName);
    setIsLoggedIn(true);
  };

  // State Routing Evaluation Point
  if (!isLoggedIn) {
    return <Login onLoginComplete={handleLoginSuccess} />;
  }

  return <Dashboard username={username} />;
}