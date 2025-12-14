import React from 'react';
import './StoriesCarousel.css';

const StoriesCarousel = ({ stories }) => {
  return (
    <div className="stories-carousel">
      <div className="stories-container">
        {stories.map(story => (
          <div key={story.storyId} className="story-item">
            <div className="story-avatar">
              <img 
                src={story.mediaUrl} 
                alt={story.authorName} 
                className="story-image"
              />
              <div className="story-ring"></div>
            </div>
            <p className="story-name">{story.authorName}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesCarousel;