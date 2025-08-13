import React, { useState } from 'react';
import Post from './Post';

function Feed({ posts, usersMap, currentUserId, onCreatePost, onToggleLike, likesMap }) {
  const [text, setText] = useState('');
  const submit = e => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onCreatePost(trimmed);
    setText('');
    };
    return (
        <section className="feed">
            <div className="new-post card">
                <form onSubmit={submit}>
                <textarea
                    placeholder="Что нового?"
                    value={text}
                    onChange={e => setText(e.target.value)}
                />
                <div className="row">
                    <button type="submit" className="btn">Опубликовать</button>
                </div>
                </form>
            </div>
            <div className="posts">
                {posts.map(p => (
                <Post
                    key={p.id}
                    post={p}
                    author={usersMap[p.authorId]}
                    currentUserId={currentUserId}
                    onToggleLike={() => onToggleLike(p.id)}
                    liked={!!likesMap[p.id]?.includes(currentUserId)}
                    likesCount={(likesMap[p.id] || []).length}
                />
                ))}
            </div>
        </section>
    );
}

export default Feed;