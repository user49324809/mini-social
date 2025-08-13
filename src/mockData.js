export const users = [
  { id: 'u1', name: 'Нина Сидорова', username: 'nina', bio: 'Фронтенд • React', avatarColor: '#8e44ad' },
  { id: 'u2', name: 'Алексей Иванов', username: 'alex', bio: 'Фотограф', avatarColor: '#16a085' }
];

export const initialPosts = [
  { id: 'p1', authorId: 'u2', text: 'Свежие кадры с поездки в горы.', image: null, createdAt: new Date().toISOString() },
  { id: 'p2', authorId: 'u1', text: 'Опубликовала новое портфолио на GitHub Pages!', image: null, createdAt: new Date(Date.now() - 86400000).toISOString() }
];