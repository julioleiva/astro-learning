/**
 * ThemeToggle Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:load
 * 
 * ¿Por qué client:load?
 * - Accesibilidad: algunos usuarios necesitan modo oscuro inmediatamente
 * - UX crítica: debe estar disponible desde el inicio
 * - Tamaño pequeño: ~2KB no afecta significativamente el performance
 * 
 * Bundle: ~2KB
 * Tiempo de hidratación: ~100ms
 */

import { useState, useEffect } from 'react';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  // Cargar tema guardado al montar
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Evitar flash de contenido no estilizado
  if (!mounted) {
    return <div className="theme-toggle-skeleton"></div>;
  }

  return (
    <div className="theme-toggle-wrapper">
      <div className="theme-toggle-info">
        <span className="badge badge-load">client:load</span>
        <span className="island-indicator">🏝️ Island Activa</span>
      </div>

      <button
        className="theme-toggle-button"
        onClick={toggleTheme}
        aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
      >
        <span className="theme-icon">
          {theme === 'light' ? '🌙' : '☀️'}
        </span>
        <span className="theme-text">
          Modo {theme === 'light' ? 'Oscuro' : 'Claro'}
        </span>
      </button>

      <div className="theme-toggle-explanation">
        <p>
          <strong>💡 ¿Por qué client:load?</strong><br/>
          El cambio de tema es importante para accesibilidad. 
          Algunos usuarios necesitan modo oscuro inmediatamente.
        </p>
        <p className="theme-current">
          Tema actual: <strong>{theme === 'light' ? 'Claro ☀️' : 'Oscuro 🌙'}</strong>
        </p>
      </div>
    </div>
  );
}
