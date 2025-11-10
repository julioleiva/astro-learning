/**
 * SearchBar Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:load
 * 
 * ¿Por qué client:load?
 * - La búsqueda es funcionalidad CRÍTICA
 * - Los usuarios esperan poder buscar inmediatamente
 * - Debe estar lista al cargar la página
 * 
 * Bundle: ~3KB
 * Tiempo de hidratación: ~150ms
 */

import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Simulación de búsqueda (en producción sería una API)
  const handleSearch = (value: string) => {
    setQuery(value);
    
    if (value.length < 2) {
      setResults([]);
      return;
    }

    setIsSearching(true);

    // Simular delay de API
    setTimeout(() => {
      const mockResults = [
        '¿Qué son las Islands?',
        'Diferencias entre client:load y client:idle',
        'Cuándo usar Astro vs Next.js',
        'Cómo optimizar el performance',
        'Islands Architecture explicada',
        'Mejores prácticas de Astro',
      ].filter(item => 
        item.toLowerCase().includes(value.toLowerCase())
      );

      setResults(mockResults);
      setIsSearching(false);
    }, 300);
  };

  return (
    <div className="search-bar-wrapper">
      <div className="search-bar-info">
        <span className="badge badge-load">client:load</span>
        <span className="island-indicator">🏝️ Island Activa</span>
      </div>
      
      <div className="search-bar">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar en la documentación..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            aria-label="Buscar"
          />
          {isSearching && <span className="search-loading">⏳</span>}
        </div>

        {results.length > 0 && (
          <div className="search-results">
            {results.map((result, index) => (
              <button
                key={index}
                className="search-result-item"
                onClick={() => {
                  setQuery(result);
                  setResults([]);
                }}
              >
                <span className="result-icon">📄</span>
                {result}
              </button>
            ))}
          </div>
        )}

        {query.length >= 2 && results.length === 0 && !isSearching && (
          <div className="search-results">
            <div className="search-no-results">
              No se encontraron resultados para "{query}"
            </div>
          </div>
        )}
      </div>

      <div className="search-bar-explanation">
        <p>
          <strong>💡 ¿Por qué client:load?</strong><br/>
          Esta búsqueda es crítica para la experiencia del usuario. 
          Se carga inmediatamente para estar disponible al instante.
        </p>
      </div>
    </div>
  );
}
