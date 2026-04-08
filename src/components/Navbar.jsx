import { Link, useNavigate } from 'react-router-dom';
import { clearSession, getSession } from '../session.js';

function Navbar() {
  const navigate = useNavigate();
  const user = getSession();

  function handleLogout() {
    clearSession();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link className="brand" to={user ? '/home' : '/login'}>Auth Session App</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/home">Home</Link>
            <Link to="/profile">Profile</Link>
            <button type="button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
