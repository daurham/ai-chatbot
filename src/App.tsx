import React from 'react';
import ChatBot from './components/ChatBot';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>AI Chatbot</h1>
        <p>Powered by AI streaming technology</p>
      </header>
      <main className="App-main">
        <ChatBot />
      </main>
    </div>
  );
}

export default App;
