import React, { useState } from 'react';
import './CreatePostModal.css';

const CreatePostModal = ({ onClose, onSubmit }) => {
  const [text, setText] = useState('');
  const [images, setImages] = useState([]);
  const [isStory, setIsStory] = useState(false);

  const handleSubmit = () => {
    if (!text.trim() && images.length === 0) {
      alert('Por favor, escribe algo o sube una imagen');
      return;
    }

    const postData = {
      text,
      mediaUrls: images,
      isStory
    };

    onSubmit(postData);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...urls]);
  };

  const removeImage = (indexToRemove) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="create-post-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Crear PublicaciÃ³n</h2>
          <button className="close-btn" onClick={onClose}>â</button>
        </div>
        
        <div className="modal-body">
          <textarea
            placeholder="Â¿En quÃ© estÃ¡s pensando?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="post-textarea"
          />
          
          {images.length > 0 && (
            <div className="uploaded-images">
              {images.map((img, index) => (
                <div key={index} className="image-preview">
                  <img src={img} alt={`Preview ${index}`} />
                  <button 
                    className="remove-image-btn" 
                    onClick={() => removeImage(index)}
                  >
                    â
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="modal-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={isStory}
                onChange={(e) => setIsStory(e.target.checked)}
              />
              <span>Publicar como historia</span>
            </label>
            
            <div className="file-input-wrapper">
              <label htmlFor="image-upload" className="file-input-label">
                ð· AÃ±adir foto
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="file-input"
              />
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancelar
          </button>
          <button className="post-btn" onClick={handleSubmit}>
            Publicar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;