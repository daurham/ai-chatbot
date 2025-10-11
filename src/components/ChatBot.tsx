import React, { useState, useRef, useEffect } from 'react';
import { API_CONFIG } from '../config/api';
import { Character, CHARACTERS, DEFAULT_CHARACTER } from '../types/character';
import CharacterSelector from './CharacterSelector';
import './ChatBot.css';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<Character>(DEFAULT_CHARACTER);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text: string, isUser: boolean) => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text,
      isUser,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const updateLastMessage = (text: string) => {
    setMessages(prev => {
      const updated = [...prev];
      if (updated.length > 0 && !updated[updated.length - 1].isUser) {
        updated[updated.length - 1].text = text;
      }
      return updated;
    });
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    addMessage(userMessage, true);
    setIsLoading(true);

    // Add empty AI message that will be updated with streaming
    addMessage('', false);

    try {
      const requestBody = {
        query: userMessage,
        system_prompt: selectedCharacter.systemPrompt,
        character_name: selectedCharacter.name,
      };
      
      console.log('Sending to API:', requestBody);
      
      const response = await fetch(API_CONFIG.BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_CONFIG.API_KEY,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let aiResponse = '';
      let hasStartedStreaming = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        aiResponse += chunk;
        
        // Switch to streaming state when we get the first chunk
        if (!hasStartedStreaming && chunk.trim()) {
          console.log('Switching to streaming state');
          setIsStreaming(true);
          hasStartedStreaming = true;
        }
        
        updateLastMessage(aiResponse);
      }
      
      // Streaming completed
      console.log('Streaming completed, switching to ready');
      setIsStreaming(false);
    } catch (error) {
      console.error('Error sending message:', error);
      updateLastMessage('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <CharacterSelector
        selectedCharacter={selectedCharacter}
        onCharacterChange={setSelectedCharacter}
        isDisabled={isLoading}
      />
      
      <div className="chatbot-header">
        <h2>Chat with {selectedCharacter.name}</h2>
        <div className="status-indicator">
          <div className={`status-dot ${isLoading && !isStreaming ? 'loading' : isStreaming ? 'streaming' : 'ready'}`}></div>
          <span>
            {isLoading && !isStreaming
              ? `${selectedCharacter.name} is thinking...` 
              : isStreaming
                ? `${selectedCharacter.name} is responding...` 
                : 'Ready to chat'
            }
          </span>
          {/* Debug info - remove in production */}
          <div style={{fontSize: '10px', opacity: 0.7}}>
            Loading: {isLoading.toString()}, Streaming: {isStreaming.toString()}
          </div>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h3>👋 Welcome!</h3>
            <p>Start a conversation with {selectedCharacter.name}. {selectedCharacter.description}</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.isUser ? 'user-message' : 'ai-message'}`}
            >
              <div className="message-content">
                <div className="message-text">
                  {message.text || (message.isUser ? '' : '...')}
                </div>
                <div className="message-time">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={isLoading}
            rows={1}
            className="message-input"
          />
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="send-button"
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
