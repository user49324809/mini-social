import React from 'react';
import FollowButton from './FollowButton';

function Sidebar({ users, currentUserId, follows, onToggleFollow, onViewProfile }) {
  return (
    <aside className="sidebar card">
      <h3>Люди</h3>
      <div className="people">
        {users.map(u => (
          <div key={u.id} className="person">
            <div className="avatar" style={{ background: u.avatarColor }} />
            <div className="person-info">
              <div className="name">{u.name}</div>
              <div className="uname">@{u.username}</div>
            </div>
            {u.id !== currentUserId && (
              <>
                <FollowButton
                  isFollowing={!!follows[currentUserId]?.includes(u.id)}
                  onClick={() => onToggleFollow(u.id)}
                />
                <button className="link-btn" onClick={() => onViewProfile(u.id)}>Профиль</button>
              </>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;