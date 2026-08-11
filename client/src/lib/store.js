const STORAGE_KEY = 'devsync_data';

const defaultData = {
  rooms: [],
  comments: {},
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultData, ...JSON.parse(raw) } : { ...defaultData };
  } catch {
    return { ...defaultData };
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getRooms() {
  return load().rooms;
}

export function getRoom(id) {
  return getRooms().find((r) => r.id === id) || null;
}

export function createRoom(room) {
  const data = load();
  const newRoom = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    comments: 0,
    collaborators: 1,
    ...room,
  };
  data.rooms.unshift(newRoom);
  save(data);
  return newRoom;
}

export function deleteRoom(id) {
  const data = load();
  data.rooms = data.rooms.filter((r) => r.id !== id);
  delete data.comments[id];
  save(data);
}

export function getComments(roomId) {
  return load().comments[roomId] || [];
}

export function addComment(roomId, comment) {
  const data = load();
  if (!data.comments[roomId]) data.comments[roomId] = [];
  const newComment = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    resolved: false,
    ...comment,
  };
  data.comments[roomId].push(newComment);
  const room = data.rooms.find((r) => r.id === roomId);
  if (room) room.comments = data.comments[roomId].length;
  save(data);
  return newComment;
}

export function toggleCommentResolved(roomId, commentId) {
  const data = load();
  const comments = data.comments[roomId] || [];
  const comment = comments.find((c) => c.id === commentId);
  if (comment) comment.resolved = !comment.resolved;
  save(data);
}

export function updateRoomCode(roomId, code) {
  const data = load();
  const room = data.rooms.find((r) => r.id === roomId);
  if (room) {
    room.code = code;
    room.updatedAt = new Date().toISOString();
    save(data);
  }
}

export function seedDemoRooms() {
  const rooms = getRooms();
  if (rooms.length > 0) return rooms;

  const demoRooms = [
    {
      title: 'Auth Middleware Refactor',
      description: 'Review JWT validation and session handling improvements',
      language: 'javascript',
      code: `const jwt = require('jsonwebtoken');

async function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ error: 'User not found' });
    }

    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
}

module.exports = authMiddleware;`,
    },
    {
      title: 'React Hook Optimization',
      description: 'Performance review for useMemo and useCallback usage',
      language: 'javascript',
      code: `import { useState, useMemo, useCallback } from 'react';

function DataTable({ data, onRowClick }) {
  const [filter, setFilter] = useState('');
  const [sortKey, setSortKey] = useState('name');

  const filtered = useMemo(() => {
    return data
      .filter(row => row.name.toLowerCase().includes(filter.toLowerCase()))
      .sort((a, b) => a[sortKey].localeCompare(b[sortKey]));
  }, [data, filter, sortKey]);

  const handleClick = useCallback((row) => {
    onRowClick?.(row);
  }, [onRowClick]);

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      {filtered.map(row => (
        <div key={row.id} onClick={() => handleClick(row)}>
          {row.name}
        </div>
      ))}
    </div>
  );
}`,
    },
  ];

  demoRooms.forEach((room) => createRoom(room));
  return getRooms();
}
