import React from 'react';
import MoodCard from '../components/MoodCard/MoodCard';
import StreakStats from '../components/StreakStats/StreakStats';
import styles from '../App.module.css'; 
import Footer from './Footer.jsx'

const Mood = () => {
    return (
        <div className={styles.pageContent}>
            <MoodCard />
            <StreakStats />
         
        </div>
    );
};

export default Mood;
