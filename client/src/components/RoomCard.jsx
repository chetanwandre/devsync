import { useNavigate } from 'react-router-dom';

function RoomCard({ room }) {
  const navigate = useNavigate();

  const timeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <div
      className="card card-clickable"
      onClick={() => navigate(`/room/${room.id}`)}
    >
      <div className="room-card-header">
        <h3 className="room-card-title">{room.title}</h3>
        <span className="room-card-lang">{room.language}</span>
      </div>
      <p className="room-card-desc">{room.description}</p>
      <div className="room-card-meta">
        <div className="room-card-stats">
          <span className="room-card-stat">💬 {room.comments || 0}</span>
          <span className="room-card-stat">👥 {room.collaborators || 1}</span>
        </div>
        <span>{timeAgo(room.updatedAt || room.createdAt)}</span>
      </div>
    </div>
  );
}

export default RoomCard;
