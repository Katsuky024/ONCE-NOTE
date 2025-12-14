import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import CreatePostModal from '../components/CreatePostModal';
import StoriesCarousel from '../components/StoriesCarousel';
import FloatingActionBtn from '../components/FloatingActionBtn';
import './FeedScreen.css';

const FeedScreen = () => {
  const [showCreatePostModal, setShowCreatePostModal] = useState(false);
  const [posts, setPosts] = useState([
    {
      postId: 'p1',
      authorId: 'u1',
      authorName: 'Alice Johnson',
      authorAvatarUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
      timestamp: '2024-06-01T12:00:00Z',
      text: '¡Hola! Acabo de unirme a mivu. ¿Alguien quiere jugar ajedrez?',
      mediaUrls: ['https://picsum.photos/400/300?random=1']
    },
    {
      postId: 'p2',
      authorId: 'u2',
      authorName: 'Bob Smith',
      authorAvatarUrl: 'https://randomuser.me/api/portraits/men/2.jpg',
      timestamp: '2024-06-01T10:30:00Z',
      text: 'Hoy cociné una deliciosa pasta casera. ¿Alguien tiene recetas recomendadas?',
      mediaUrls: []
    },
    {
      postId: 'p3',
      authorId: 'u3',
      authorName: 'Carol Davis',
      authorAvatarUrl: 'https://randomuser.me/api/portraits/women/3.jpg',
      timestamp: '2024-05-31T18:45:00Z',
      text: 'Acabo de terminar mi nuevo cuadro de acuarela. Me encantaría recibir feedback.',
      mediaUrls: ['https://picsum.photos/400/500?random=2']
    }
  ]);

  const [stories, setStories] = useState([
    {
      storyId: 's1',
      authorId: 'u4',
      authorName: 'David Wilson',
      mediaUrl: 'https://picsum.photos/200/200?random=3',
      timestamp: '2024-06-01T08:00:00Z'
    },
    {
      storyId: 's2',
      authorId: 'u5',
      authorName: 'Emma Brown',
      mediaUrl: 'https://picsum.photos/200/200?random=4',
      timestamp: '2024-06-01T07:30:00Z'
    },
    {
      storyId: 's3',
      authorId: 'u1',
      authorName: 'Alice Johnson',
      mediaUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
      timestamp: '2024-06-01T06:45:00Z'
    }
  ]);

  const handleCreatePost = (postData) => {
    const newPost = {
      ...postData,
      postId: `p${posts.length + 1}`,
      authorId: 'u1',
      authorName: 'Current User',
      authorAvatarUrl: 'https://via.placeholder.com/150',
      timestamp: new Date().toISOString()
    };
    
    setPosts([newPost, ...posts]);
    setShowCreatePostModal(false);
  };

  return (
    <div className="feed-screen">
      <StoriesCarousel stories={stories} />
      
      <div className="posts-container">
        {posts.map(post => (
          <PostCard key={post.postId} post={post} />
        ))}
      </div>
      
      <FloatingActionBtn onClick={() => setShowCreatePostModal(true)} />
      
      {showCreatePostModal && (
        <CreatePostModal 
          onClose={() => setShowCreatePostModal(false)} 
          onSubmit={handleCreatePost}
        />
      )}
    </div>
  );
};

export default FeedScreen;