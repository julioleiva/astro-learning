/**
 * Newsletter Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:visible
 * 
 * ¿Por qué client:visible?
 * - Está al final de la página (below the fold)
 * - No todos los usuarios llegan hasta aquí
 * - Solo se carga cuando el usuario hace scroll hasta este componente
 * 
 * Bundle: ~5KB
 * Tiempo de hidratación: Cuando sea visible en el viewport
 */

import { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Por favor ingresa un email válido');
      return;
    }

    setStatus('loading');
    
    // Simular llamada a API
    setTimeout(() => {
      setStatus('success');
      setMessage('¡Gracias por suscribirte! 🎉');
      setEmail('');
      
      // Reset después de 3 segundos
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="newsletter-wrapper">
      <div className="newsletter-info">
        <span className="badge badge-visible">client:visible</span>
        <span className="island-indicator">🏝️ Island Activa</span>
      </div>

      <div className="newsletter-content">
        <div className="newsletter-header">
          <span className="newsletter-icon">📧</span>
          <h3>Suscríbete al Newsletter</h3>
          <p>Recibe las últimas actualizaciones sobre Astro y web development</p>
        </div>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              className="newsletter-input"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading' || status === 'success'}
              aria-label="Email"
            />
            <button
              type="submit"
              className={`newsletter-button ${status}`}
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'loading' && '⏳ Enviando...'}
              {status === 'success' && '✅ ¡Listo!'}
              {status === 'idle' && '→ Suscribirse'}
              {status === 'error' && '→ Intentar de nuevo'}
            </button>
          </div>

          {message && (
            <div className={`newsletter-message ${status}`}>
              {message}
            </div>
          )}
        </form>

        <p className="newsletter-privacy">
          <small>
            🔒 Tu privacidad es importante. No compartimos tu email con terceros.
          </small>
        </p>
      </div>

      <div className="newsletter-explanation">
        <p>
          <strong>💡 ¿Por qué client:visible?</strong><br/>
          Este formulario está al final de la página. Solo se carga el JavaScript 
          cuando haces scroll hasta aquí. Ahorra recursos si el usuario nunca llega.
        </p>
        <p className="hydration-info">
          👁️ Se hidrata al entrar en el viewport
        </p>
      </div>
    </div>
  );
}
