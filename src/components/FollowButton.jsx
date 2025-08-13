import React from 'react';

function FollowButton({ isFollowing, onClick }) {
  return (
    <button className={`follow-btn ${isFollowing ? 'following' : ''}`} onClick={onClick}>
      {isFollowing ? 'Отписаться' : 'Подписаться'}
    </button>
  );
}

export default FollowButton