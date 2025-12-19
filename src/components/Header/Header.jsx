import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import logo from '../../assets/logo.png';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logoContainer}>
            {/* Using the image provided by user as logo, falling back to icon if needed, 
                but user specifically asked to use the png. Code below uses the png. */}
            <img src={logo} alt="UFlow Logo" className={styles.logoImage} />
          </div>
          <h1 className={styles.title}>UFlow</h1>
        </div>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? `${styles.link} ${styles.activeLink}` : styles.link}
          >
            Home
          </NavLink>
          <NavLink
            to="/mood"
            className={({ isActive }) => isActive ? `${styles.link} ${styles.activeLink}` : styles.link}
          >
            Mood
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) => isActive ? `${styles.link} ${styles.activeLink}` : styles.link}
          >
            Calendar
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) => isActive ? `${styles.link} ${styles.activeLink}` : styles.link}
          >
            Resources
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <button className={styles.notificationBtn}>
            <span className="material-symbols-outlined">notifications</span>
            <span className={styles.badge}></span>
          </button>
          <button className={styles.profileBtn}>
            <span className={styles.profileText}>Profile</span>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>person</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
