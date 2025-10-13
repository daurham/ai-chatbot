import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import ChatBot from './components/ChatBot';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <header className="App-header">
          <div className="header-content">
            <div className="header-text">
              <h1>AI Chatbot</h1>
              <p>Powered by AI streaming technology</p>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main className="App-main">
          <ChatBot />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
