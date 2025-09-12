import React, { useState, useEffect } from "react";

function App() {
  const [subjects, setSubjects] = useState([
    { name: "수학", importance: 3 },
    { name: "영어", importance: 2 },
    { name: "국어", importance: 1 },
  ]);
  const [studyTime, setStudyTime] = useState(180);
  const [schedule, setSchedule] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const generateSchedule = () => {
    const totalImportance = subjects.reduce((acc, s) => acc + s.importance, 0);
    let newSchedule = [];
    let startTime = 9 * 60;

    subjects.forEach((subject) => {
      const allocated = Math.round((subject.importance / totalImportance) * studyTime);
      newSchedule.push({
        subject: subject.name,
        start: startTime,
        end: startTime + allocated,
      });
      startTime += allocated + 10;
    });

    setSchedule(newSchedule);
    setCurrentIndex(0);
  };

  const formatTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  const renderSchedule = () => (
    <div style={styles.scheduleGrid}>
      {schedule.map((item, idx) => (
        <div
          key={idx}
          style={{
            ...styles.card,
            border: idx === currentIndex ? "3px solid #ff6ec7" : "2px solid #ddd",
            transform: idx === currentIndex ? "scale(1.05)" : "scale(1)",
            background: idx === currentIndex
              ? "linear-gradient(135deg, #ff6ec7, #845ec2)"
              : "linear-gradient(135deg, #f3f3f3, #eaeaea)",
            color: idx === currentIndex ? "white" : "black",
          }}
        >
          <h3>{item.subject}</h3>
          <p>
            {formatTime(item.start)} ~ {formatTime(item.end)}
          </p>
        </div>
      ))}
    </div>
  );

  const nextSubject = () => {
    if (currentIndex < schedule.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  useEffect(() => {
    generateSchedule();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌟 TimeFit</h1>
      <h2 style={styles.subtitle}>오늘의 추천 스케줄</h2>
      {renderSchedule()}

      <div style={styles.currentSection}>
        <h3 style={styles.currentTitle}>현재 과목</h3>
        {schedule.length > 0 ? (
          <p style={styles.currentSubject}>{schedule[currentIndex].subject}</p>
        ) : (
          <p style={styles.noSchedule}>스케줄이 없습니다.</p>
        )}
        <button onClick={nextSubject} style={styles.button}>
          다음 과목 →
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
    textAlign: "center",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    minHeight: "100vh",
    color: "white",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
    textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "20px",
  },
  scheduleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "30px",
  },
  card: {
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease",
  },
  currentSection: {
    marginTop: "20px",
    padding: "20px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(6px)",
    display: "inline-block",
    minWidth: "250px",
  },
  currentTitle: {
    fontSize: "1.3rem",
    marginBottom: "10px",
  },
  currentSubject: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  noSchedule: {
    fontSize: "1rem",
    fontStyle: "italic",
    marginBottom: "15px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "30px",
    background: "linear-gradient(135deg, #ff6ec7, #845ec2)",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default App;
