import React from 'react';
import LikeButton from './LikeButton';

function Post({ post, author, onToggleLike, liked, likesCount, currentUserId }) {
  return (
    <article className="post card">
      <div className="post-head">
        <div className="avatar" style={{ background: author.avatarColor }} />
        <div className="meta">
          <div className="author">{author.name} <span className="uname">@{author.username}</span></div>
          <div className="time">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <div className="post-body">
        <p>{post.text}</p>
        {post.image && <img src={post.image} alt="post" />}
      </div>
      <div className="post-actions">
        <LikeButton onClick={onToggleLike} active={liked} count={likesCount} />
      </div>
    </article>
  );
}

export default Post;