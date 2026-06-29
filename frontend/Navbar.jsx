import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to={user ? '/dashboard' : '/'} className={styles.logo}>
          <span className={styles.logoIcon}>🩸</span>
          BloodBridge
        </Link>
        <div className={styles.navLinks}>
          {user ? (
            <>
              <span className={styles.welcome}>Welcome, {user.username}</span>
              <button className={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <span className={styles.tagline}>Connecting Lives</span>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
