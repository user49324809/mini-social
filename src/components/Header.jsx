import React from 'react';

function Header({ currentUser, onSwitchUser }) {
  return (
    <header className="topbar">
      <div className="brand">MiniSocial</div>
      <div className="top-actions">
        <div className="current-user" title={currentUser?.name}>
          <div className="avatar" style={{ background: currentUser?.avatarColor }} />
          <span className="username">@{currentUser?.username}</span>
        </div>
        <select
          value={currentUser?.id}
          onChange={e => onSwitchUser(e.target.value)}
          className="user-switch"
          aria-label="Switch user"
        >
          <option value="">— Switch user —</option>
        </select>
      </div>
    </header>
  );
}

export default Header;