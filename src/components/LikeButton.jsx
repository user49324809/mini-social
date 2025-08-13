import React from 'react';

function LikeButton({ onClick, active, count }) {
  return (
    <button className={`like-btn ${active ? 'active' : ''}`} onClick={onClick} aria-pressed={active}>
      ❤️ {count}
    </button>
  );
}

export default LikeButton;