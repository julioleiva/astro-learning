/**
 * ImageGallery Component (React Island)
 * 
 * 🏝️ ISLAND INTERACTIVA
 * Directiva: client:visible
 * 
 * ¿Por qué client:visible?
 * - Galería pesada con imágenes
 * - No es contenido above the fold
 * - Solo se necesita si el usuario scrollea hasta aquí
 * 
 * Bundle: ~6KB
 * Tiempo de hidratación: Cuando sea visible en el viewport
 */

import { useState } from 'react';
import './ImageGallery.css';

interface Image {
  id: number;
  url: string;
  title: string;
  description: string;
}

const images: Image[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80',
    title: 'Astro Logo',
    description: 'El logo oficial de Astro',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    title: 'Desarrollo Web',
    description: 'Código moderno y eficiente',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    title: 'Performance',
    description: 'Optimización máxima',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
    title: 'React Components',
    description: 'Componentes interactivos',
  },
];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<Image | null>(null);

  return (
    <div className="gallery-wrapper">
      <div className="gallery-info">
        <span className="badge badge-visible">client:visible</span>
        <span className="island-indicator">🏝️ Island Activa</span>
      </div>

      <div className="gallery-header">
        <h3>🖼️ Galería Interactiva</h3>
        <p>Haz clic en cualquier imagen para verla en detalle</p>
      </div>

      <div className="gallery-grid">
        {images.map((image) => (
          <button
            key={image.id}
            className="gallery-item"
            onClick={() => setSelectedImage(image)}
            aria-label={`Ver ${image.title}`}
          >
            <img
              src={image.url}
              alt={image.title}
              loading="lazy"
            />
            <div className="gallery-item-overlay">
              <h4>{image.title}</h4>
              <p>{image.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal de imagen */}
      {selectedImage && (
        <div
          className="gallery-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="gallery-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Cerrar"
            >
              ✕
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
            />
            <div className="gallery-modal-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="gallery-explanation">
        <p>
          <strong>💡 ¿Por qué client:visible?</strong><br/>
          Esta galería de imágenes es pesada y está abajo en la página. 
          El JavaScript solo se carga cuando scrolleas hasta aquí, 
          ahorrando recursos si nunca llegas a ver la galería.
        </p>
        <p className="hydration-info">
          👁️ Se hidrata al entrar en el viewport ({images.length} imágenes)
        </p>
      </div>
    </div>
  );
}
