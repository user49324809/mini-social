import React, { useEffect, useMemo, useState } from 'react';
import { users as mockUsers, initialPosts as mockPosts } from './mockData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Profile from './components/Profile';
import './App';

const LS_KEY = 'mini_social_v1';
function App() {
  const [users] = useState(mockUsers);
  const [posts, setPosts] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try { return JSON.parse(raw).posts || mockPosts; } catch { return mockPosts; }
    }
    return mockPosts;
  });
  const [currentUserId, setCurrentUserId] = useState(users[0].id);
  const [follows, setFollows] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try { return JSON.parse(raw).follows || {}; } catch { return {}; }
    }
    return {};
  });
  const [likesMap, setLikesMap] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try { return JSON.parse(raw).likesMap || {}; } catch { return {}; }
    }
    return {};
  });
  useEffect(() => {
    const payload = { posts, follows, likesMap };
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  }, [posts, follows, likesMap]);
  const usersMap = useMemo(() => {
    const m = {};
    users.forEach(u => (m[u.id] = u));
    return m;
  }, [users]);
  const createPost = (text) => {
    const newPost = `{ id: p${Date.now()}, authorId: currentUserId, text, image: null, createdAt: new Date().toISOString() }`;
    setPosts(prev => [newPost, ...prev]);
  };
  const toggleLike = (postId) => {
    setLikesMap(prev => {
      const next = { ...prev };
      const arr = new Set(next[postId] || []);
      if (arr.has(currentUserId)) arr.delete(currentUserId); else arr.add(currentUserId);
      next[postId] = Array.from(arr);
      return next;
    });
  };
  const toggleFollow = (userId) => {
    setFollows(prev => {
      const p = { ...prev };
      const arr = new Set(p[currentUserId] || []);
      if (arr.has(userId)) arr.delete(userId); else arr.add(userId);
      p[currentUserId] = Array.from(arr);
      return p;
    });
  };
  const [viewProfileId, setViewProfileId] = useState(null);
  const visiblePosts = useMemo(() => {
    const following = new Set(follows[currentUserId] || []);
    following.add(currentUserId);
    return posts.filter(p => following.has(p.authorId));
  }, [posts, follows, currentUserId]);
  return (
    <div className="app">
      <div className="container">
        <div className="top-row">
          <div className="brand">MiniSocial</div>
          <div>
            <label>Пользователь: </label>
            <select value={currentUserId} onChange={e => setCurrentUserId(e.target.value)}>
              {users.map(u => <option key={u.id} value={u.id}>{u.name} (@{u.username})</option>)}
            </select>
          </div>
        </div>
        <div className="layout">
          <Header
          users={users}
          onSwitchUser={setCurrentUserId}
          />
          <Sidebar
            users={users}
            currentUserId={currentUserId}
            follows={follows}
            onToggleFollow={(id) => toggleFollow(id)}
            onViewProfile={(id) => setViewProfileId(id)}
          />
          <main className="main">
            <Feed
              posts={visiblePosts}
              usersMap={usersMap}
              currentUserId={currentUserId}
              onCreatePost={createPost}
              onToggleLike={toggleLike}
              likesMap={likesMap}
            />
          </main>
          <div className="right">
            <Profile
              user={usersMap[viewProfileId || currentUserId]}
              posts={posts}
              isFollowing={(follows[currentUserId] || currentUserId)}
              onToggleFollow={(id) => toggleFollow(id)}
              currentUserId={currentUserId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
