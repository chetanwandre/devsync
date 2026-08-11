import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import RoomCard from '../components/RoomCard';
import CreateRoomModal from '../components/CreateRoomModal';
import { isAuthenticated } from '../lib/auth';
import { getRooms, seedDemoRooms } from '../lib/store';

function Dashboard() {
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    seedDemoRooms();
    setRooms(getRooms());
  }, [navigate]);

  const refreshRooms = () => setRooms(getRooms());

  return (
    <div className="page">
      <Header />
      <main className="dashboard-main">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Review Rooms</h1>
              <p className="dashboard-subtitle">
                Create or join a session to start reviewing code
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              + New Room
            </button>
          </div>

          {rooms.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <h3>No review rooms yet</h3>
              <p>Create your first room to get started</p>
              <button
                className="btn btn-primary"
                style={{ marginTop: 20 }}
                onClick={() => setShowModal(true)}
              >
                Create Room
              </button>
            </div>
          ) : (
            <div className="rooms-grid">
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <CreateRoomModal
          onClose={() => setShowModal(false)}
          onCreated={refreshRooms}
        />
      )}
    </div>
  );
}

export default Dashboard;
