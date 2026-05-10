import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

function App() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [sessionsHistory, setSessionsHistory] = useState([]);

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      clearInterval(interval);
      handleSessionEnd();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleSessionEnd = async () => {
    const sessionType = isWorkSession ? 'Work' : 'Break';
    const duration = isWorkSession ? 25 : 5;
    
    alert(`${sessionType} session completed!`);

    try {
      await axios.post('http://localhost:5000/api/sessions', {
        sessionType,
        duration
      });
      fetchSessions();
    } catch (error) {
      console.error("Error saving session:", error);
    }

    if (isWorkSession) {
      setIsWorkSession(false);
      setTimeLeft(BREAK_TIME);
    } else {
      setIsWorkSession(true);
      setTimeLeft(WORK_TIME);
    }
    
    setIsActive(true);
  };

  const fetchSessions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/sessions');
      setSessionsHistory(response.data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsWorkSession(true);
    setTimeLeft(WORK_TIME);
  };

  return (
    <div className="app-container">
      <h1 className="title">Pomodoro Timer</h1>
      
      <div className={`session-type ${isWorkSession ? 'work' : 'break'}`}>
        {isWorkSession ? 'Work Session' : 'Break Time'}
      </div>

      <div className="timer-display">
        {formatTime(timeLeft)}
      </div>

      <div className="controls">
        <button 
          className={`btn ${isActive ? 'btn-pause' : 'btn-start'}`} 
          onClick={toggleTimer}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button className="btn btn-reset" onClick={resetTimer}>
          Reset
        </button>
      </div>

      <div className="history-section">
        <h2 className="history-title">Recent Sessions</h2>
        <ul className="history-list">
          {sessionsHistory.slice(0, 5).map((session, index) => (
            <li key={index} className="history-item">
              <span>{session.sessionType} ({session.duration} min)</span>
              <span>{new Date(session.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </li>
          ))}
          {sessionsHistory.length === 0 && (
            <li className="history-item" style={{color: '#6b7280'}}>No sessions recorded yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
