
import React from 'react';
import LoginScreen from './pages/LoginScreen';

export default function App() {
  const handleLoginSuccess = (data) => {
    console.log('Authenticated (UI demo):', data);
    alert(`Welcome to SyncSpace, ${data.fullName || data.email}!`);
  };

  return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
}
