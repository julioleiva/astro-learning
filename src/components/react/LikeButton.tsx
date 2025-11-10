/**
 * LikeButton Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:idle
 * 
 * ¿Por qué client:idle?
 * - No es crítico: el usuario primero LEE el contenido
 * - Puede esperar: dar like no es urgente
 * - Ahorra recursos: se carga cuando el navegador está desocupado
 * 
 * Bundle: ~4KB
 * Tiempo de hidratación: Variable (cuando el navegador esté idle)
 */

import { useState, useEffect } from 'react';
import './LikeButton.css';

interface LikeButtonProps {
  articleId?: string;
}

export default function LikeButton({ articleId = 'demo-article' }: LikeButtonProps) {
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Cargar likes guardados
  useEffect(() => {
    const savedLikes = localStorage.getItem(`likes-${articleId}`);
    const savedHasLiked = localStorage.getItem(`hasLiked-${articleId}`);
    
    if (savedLikes) setLikes(parseInt(savedLikes));
    if (savedHasLiked) setHasLiked(savedHasLiked === 'true');
  }, [articleId]);

  const handleLike = () => {
    if (hasLiked) {
      // Unlike
      const newLikes = likes - 1;
      setLikes(newLikes);
      setHasLiked(false);
      localStorage.setItem(`likes-${articleId}`, newLikes.toString());
      localStorage.setItem(`hasLiked-${articleId}`, 'false');
    } else {
      // Like
      const newLikes = likes + 1;
      setLikes(newLikes);
      setHasLiked(true);
      setIsAnimating(true);
      localStorage.setItem(`likes-${articleId}`, newLikes.toString());
      localStorage.setItem(`hasLiked-${articleId}`, 'true');
      
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  return (
    <div className="like-button-wrapper">
      <div className="like-button-info">
        <span className="badge badge-idle">client:idle</span>
        <span className="island-indicator">🏝️ Island Activa</span>
      </div>

      <button
        className={`like-button ${hasLiked ? 'liked' : ''} ${isAnimating ? 'animating' : ''}`}
        onClick={handleLike}
        aria-label={hasLiked ? 'Quitar me gusta' : 'Me gusta'}
      >
        <span className="like-icon">
          {hasLiked ? '❤️' : '🤍'}
        </span>
        <span className="like-count">{likes}</span>
        <span className="like-text">
          {hasLiked ? 'Te gusta' : 'Me gusta'}
        </span>
      </button>

      {isAnimating && (
        <div className="like-particles">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="particle" style={{
              '--angle': `${(360 / 5) * i}deg`
            } as React.CSSProperties}>
              ✨
            </span>
          ))}
        </div>
      )}

      <div className="like-button-explanation">
        <p>
          <strong>💡 ¿Por qué client:idle?</strong><br/>
          El botón de like no es crítico. Los usuarios primero leen el contenido, 
          luego deciden si les gusta. Este componente se hidrata cuando el 
          navegador termina con las tareas prioritarias.
        </p>
        <p className="hydration-info">
          ⏱️ Se hidrata después del contenido crítico
        </p>
      </div>
    </div>
  );
}
