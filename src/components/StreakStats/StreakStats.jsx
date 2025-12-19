import React from 'react';
import styles from './StreakStats.module.css';

const StreakStats = () => {
    const days = [
        { label: 'M', height: '60%', active: false },
        { label: 'T', height: '40%', active: false },
        { label: 'W', height: '80%', active: false },
        { label: 'T', height: '50%', active: false },
        { label: 'F', height: '100%', active: true }, // Current day, full height & highlighted
        { label: 'S', height: '20%', active: false, empty: true },
        { label: 'S', height: '20%', active: false, empty: true },
    ];

    return (
        <div className={styles.container}>
            <p className={styles.title}>Your week so far</p>
            <div className={styles.chart}>
                {days.map((day, index) => (
                    <div key={index} className={styles.barGroup}>
                        <div
                            className={`${styles.bar} ${day.active ? styles.barActive : ''} ${day.empty ? styles.barEmpty : ''}`}
                            style={{ height: day.empty ? '0.5rem' : day.height }} // Use fixed height for empty placeholders or dynamic
                        // Actually HTML used Tailwind h-6, h-4, h-8 etc. 
                        // I will use style height if active/past, and fixed small height for future.
                        // Logic: if empty, just a dot. If not, bar.
                        ></div>
                        <span className={`${styles.label} ${day.active ? styles.labelActive : ''}`}>
                            {day.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StreakStats;
