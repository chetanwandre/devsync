import { useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { logout, getUser } from '../lib/auth';

function Header({ showBack }) {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div
        className="header-logo"
        style={{ cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}
      >
        <Logo />
        DevSync
      </div>
      <div className="header-user">
        {showBack && (
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
            ← Back
          </button>
        )}
        {user && (
          <>
            <img
              src={user.avatarUrl}
              alt={user.username}
              className="header-avatar"
            />
            <span className="header-username">{user.displayName}</span>
          </>
        )}
        <button className="btn btn-ghost btn-danger" onClick={handleLogout}>
          Sign out
        </button>
      </div>
    </header>
  );
}

export default Header;
