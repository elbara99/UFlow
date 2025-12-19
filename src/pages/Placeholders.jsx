import React from 'react';
import styles from '../App.module.css';

export const Home = () => (
    <div className={styles.pageContent}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Welcome Home</h1>
        <p>This is a placeholder for the Home page.</p>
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
