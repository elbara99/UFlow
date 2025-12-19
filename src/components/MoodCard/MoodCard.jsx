import React, { useState } from 'react';
import styles from './MoodCard.module.css';

const MoodCard = () => {
    const [selectedMood, setSelectedMood] = useState('Okay'); // Default to 'Okay' as in HTML
    const [selectedChips, setSelectedChips] = useState(['Exams']); // Default to 'Exams'
    const [note, setNote] = useState('');

    const moods = [
        { label: 'Stressed', icon: 'sentiment_very_dissatisfied' },
        { label: 'Meh', icon: 'sentiment_dissatisfied' },
        { label: 'Okay', icon: 'sentiment_neutral' },
        { label: 'Good', icon: 'sentiment_satisfied' },
        { label: 'Amazing', icon: 'sentiment_very_satisfied' },
    ];

    const chips = ['Exams', 'Social', 'Sleep', 'Health', 'Food', 'Weather'];

    const toggleChip = (chip) => {
        if (selectedChips.includes(chip)) {
            setSelectedChips(selectedChips.filter(c => c !== chip));
        } else {
            setSelectedChips([...selectedChips, chip]);
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h2 className={styles.title}>How are you feeling today?</h2>
                <p className={styles.subtitle}>Take a moment to reflect. No pressure, just a check-in.</p>
            </div>

            <div className={styles.moodSection}>
                <div className={styles.moodTrack}>
                    {/* Connector Line */}
                    <div className={styles.connector}></div>

                    {moods.map((mood) => {
                        const isSelected = selectedMood === mood.label;
                        return (
                            <button
                                key={mood.label}
                                className={styles.moodButton}
                                onClick={() => setSelectedMood(mood.label)}
                            >
                                <div className={`${styles.moodCircle} ${isSelected ? styles.selected : ''}`}>
                                    <span className={`material-symbols-outlined ${isSelected ? 'filled' : ''} ${styles.moodIcon}`}>
                                        {mood.icon}
                                    </span>
                                </div>
                                <span className={`${styles.moodLabel} ${isSelected ? styles.labelVisible : ''}`}>
                                    {mood.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.contextSection}>
                <h3 className={styles.sectionTitle}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary-color)' }}>psychology</span>
                    What's impacting your mood?
                </h3>
                <div className={styles.chipContainer}>
                    {chips.map(chip => {
                        const isSelected = selectedChips.includes(chip);
                        return (
                            <button
                                key={chip}
                                className={`${styles.chip} ${isSelected ? styles.activeChip : ''}`}
                                onClick={() => toggleChip(chip)}
                            >
                                <span>{chip}</span>
                                {isSelected && <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>}
                            </button>
                        );
                    })}
                    <button className={styles.chip}>
                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add</span>
                        Custom
                    </button>
                </div>
            </div>

            <div className={styles.noteSection}>
                <label htmlFor="note" className={styles.label}>Add a quick note (optional)</label>
                <div className={styles.textareaWrapper}>
                    <textarea
                        id="note"
                        className={styles.textarea}
                        placeholder="I'm feeling this way because..."
                        rows="3"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    ></textarea>
                    <div className={styles.editIcon}>
                        <span className="material-symbols-outlined">edit_note</span>
                    </div>
                </div>
            </div>

            <div className={styles.actionSection}>
                <button className={styles.checkInBtn}>
                    <span>Check-in</span>
                    <span className="material-symbols-outlined">check_circle</span>
                </button>
            </div>
        </div>
    );
};

export default MoodCard;
