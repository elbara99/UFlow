import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import Mood from './pages/Mood';
import { Home, Calendar, Resources } from './pages/Placeholders';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.appContainer}>
        <Header />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mood" element={<Mood />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/resources" element={<Resources />} />
            {/* Redirect default to mood if desired, or keep home. 
                Given user request "convert it", and "header with router", 
                I'll keep standard routing. 
            */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
