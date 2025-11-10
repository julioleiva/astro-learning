/**
 * ChatWidget Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:idle
 * 
 * ¿Por qué client:idle?
 * - Soporte no urgente: no bloquea la lectura del contenido principal
 * - Widget pesado: ~8KB que no queremos cargar inmediatamente
 * - Uso secundario: pocos usuarios lo usan de inmediato
 * 
 * Bundle: ~8KB
 * Tiempo de hidratación: Variable (cuando el navegador esté idle)
 */

import { useState } from 'react';
import './ChatWidget.css';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '¡Hola! 👋 Soy un asistente virtual. ¿En qué puedo ayudarte?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simular respuesta del bot
    setTimeout(() => {
      let botResponse = '';

      if (inputValue.toLowerCase().includes('island')) {
        botResponse = '🏝️ Las Islands son componentes interactivos que se hidratan de forma independiente. ¡Genial que preguntes!';
      } else if (inputValue.toLowerCase().includes('astro')) {
        botResponse = '🚀 Astro es un framework moderno que prioriza el performance enviando zero JavaScript por defecto.';
      } else if (inputValue.toLowerCase().includes('client')) {
        botResponse = 'Las directivas client:* controlan cuándo se hidrata un componente: load (inmediato), idle (cuando pueda), visible (al verlo).';
      } else {
        botResponse = '¡Interesante pregunta! Este es un chat de demostración. En producción estaría conectado a una API real. 😊';
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        className={`chat-fab ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat'}
      >
        {isOpen ? '✕' : '💬'}
        <span className="badge badge-idle-mini">idle</span>
      </button>

      {/* Widget del chat */}
      <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-info">
            <span className="chat-status">🟢</span>
            <div>
              <h4>Asistente Virtual</h4>
              <p>Siempre disponible</p>
            </div>
          </div>
          <button
            className="chat-close"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar chat"
          >
            ✕
          </button>
        </div>

        <div className="chat-messages">
          {messages.map(message => (
            <div
              key={message.id}
              className={`chat-message ${message.sender}`}
            >
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">
                  {message.timestamp.toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-wrapper">
          <input
            type="text"
            className="chat-input"
            placeholder="Escribe un mensaje..."
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            className="chat-send"
            onClick={handleSend}
            disabled={!inputValue.trim()}
            aria-label="Enviar mensaje"
          >
            ➤
          </button>
        </div>

        <div className="chat-footer">
          <p>
            <strong>💡 client:idle</strong> - Se hidrata cuando el navegador está libre
          </p>
        </div>
      </div>
    </>
  );
}
