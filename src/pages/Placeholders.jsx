import React from 'react';
import styles from '../App.module.css';
import Footer from './Footer.jsx'
export const Home = () => (
   <div className={styles.pageContent}>
    <div className={styles.container}>
  <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
      Your day, your opportunities!!
  </h1>
  <div className={styles.text_bg}>
  <p>
     Get personalized suggestions based on your mood, interests, and available
    opportunities—today and ahead
  </p></div></div>
  <Footer/>
</div>
);

export const Calendar = () => (
    <div className={styles.pageContent}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Calendar</h1>
        <p>Upcoming events will appear here.</p>
    </div>
);

export const Resources = () => (
    <div className={styles.pageContent}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Resources</h1>
        <p>Helpful resources for your well-being.</p>
    </div>
);
