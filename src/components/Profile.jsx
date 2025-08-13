import React from 'react';

function Profile({ user, posts, isFollowing, onToggleFollow, currentUserId }) {
  if (!user) return <div className="card">Профиль не найден</div>;
  const userPosts = posts.filter(p => p.authorId === user.id);
  return (
    <aside className="profile card">
      <div className="profile-head">
        <div className="avatar large" style={{ background: user.avatarColor }} />
        <h3>{user.name}</h3>
        <div className="uname">@{user.username}</div>
        <p className="bio">{user.bio}</p>
        {user.id !== currentUserId && <button className="btn" onClick={() => onToggleFollow(user.id)}>{isFollowing ? 'Отписаться' : 'Подписаться'}</button>}
      </div>
      <div className="profile-stats">
        <div>Посты: {userPosts.length}</div>
        <div>Подписан(ы): { }—</div>
      </div>
      <div className="profile-posts">
        <h4>Посты</h4>
        {userPosts.map(p => <div key={p.id} className="mini-post">{p.text.slice(0, 80)}{p.text.length>80?'...':''}</div>)}
      </div>
    </aside>
  );
}

export default Profile;