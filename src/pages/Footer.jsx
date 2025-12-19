import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
     
        <div className={styles.buttonGroup}>
          <button className={styles.blueButton}>
            Explore Today's Opportunities
          </button>
        </div>

       
        <nav className={styles.nav}>
          <a href="/privacy" className={styles.navLink}>Privacy</a>
          <a href="/terms" className={styles.navLink}>Terms</a>
          <a href="/settings" className={styles.navLink}>Preferences</a>
        </nav>

      
        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} Opportunities App. Stay inspired.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;