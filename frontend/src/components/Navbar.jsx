import { Link } from 'react-router';



function Navbar({ user, onLogout }) {
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link className="brand" to="/">Study Notes</Link>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="welcome">Hello, {user}</span>
              <button className="button button-secondary" type="button" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;