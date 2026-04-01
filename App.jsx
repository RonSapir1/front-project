import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ChatLayout from './components/ChatLayout';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setCurrentView('chat');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  return (
    <div className="App">
      {currentView === 'login' && (
        <LoginForm
          onLoginSuccess={handleAuthSuccess}
          onNavigateToRegister={() => setCurrentView('register')}
        />
      )}

      {currentView === 'register' && (
        <RegisterForm
          onRegisterSuccess={handleAuthSuccess}
          onNavigateToLogin={() => setCurrentView('login')}
        />
      )}

      {currentView === 'chat' && (
        <ChatLayout
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;