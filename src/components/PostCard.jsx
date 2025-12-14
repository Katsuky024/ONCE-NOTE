import React from 'react';
import './PostCard.css';

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <img 
          src={post.authorAvatarUrl} 
          alt={post.authorName} 
          className="avatar"
        />
        <div className="post-author-info">
          <h3>{post.authorName}</h3>
          <p className="post-time">{formatDate(post.timestamp)}</p>
        </div>
      </div>
      
      <div className="post-content">
        <p>{post.text}</p>
      </div>
      
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div className="post-media">
          {post.mediaUrls.map((url, index) => (
            <img 
              key={index} 
              src={url} 
              alt={`Post media ${index + 1}`} 
              className="post-image"
            />
          ))}
        </div>
      )}
      
      <div className="post-actions">
        <button className="action-btn">👍 Me gusta</button>
        <button className="action-btn">💬 Comentar</button>
        <button className="action-btn">↗️ Compartir</button>
      </div>
    </div>
  );
};

export default PostCard;