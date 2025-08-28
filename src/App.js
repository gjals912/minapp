import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // 목표 수면 시간
  const [goal, setGoal] = useState(() => Number(localStorage.getItem("goal")) || 8);
  // 오늘 수면 시간
  const [todaySleep, setTodaySleep] = useState(() => {
    const sleepData = JSON.parse(localStorage.getItem("sleepData")) || [];
    const today = new Date().toISOString().slice(0, 10);
    const todayRecord = sleepData.find(d => d.date === today);
    return todayRecord ? todayRecord.hours : "";
  });
  // 습관 체크
  const [habits, setHabits] = useState(() => {
    const defaultHabits = [
      { text: "잠들기 1시간 전 스마트폰 사용 줄이기", checked: false },
      { text: "일정한 시간에 잠들기", checked: false },
      { text: "어두운 방에서 수면하기", checked: false }
    ];
    const sleepData = JSON.parse(localStorage.getItem("sleepData")) || [];
    const today = new Date().toISOString().slice(0, 10);
    const todayRecord = sleepData.find(d => d.date === today);
    return todayRecord ? todayRecord.habits : defaultHabits;
  });
  // 주간 데이터
  const [sleepData, setSleepData] = useState(() => JSON.parse(localStorage.getItem("sleepData")) || []);

  // 오늘 점수 계산
  const score = todaySleep && goal ? Math.min(100, (todaySleep / goal) * 100).toFixed(0) : 0;

  // 오늘 데이터 저장
  const saveToday = () => {
    const today = new Date().toISOString().slice(0, 10);
    const newData = sleepData.filter(d => d.date !== today);
    const updated = [...newData, { date: today, hours: Number(todaySleep), habits }];
    setSleepData(updated);
    localStorage.setItem("sleepData", JSON.stringify(updated));
    localStorage.setItem("goal", goal);
    alert("저장 완료!");
  };

  // 습관 체크 토글
  const toggleHabit = idx => {
    const newHabits = [...habits];
    newHabits[idx].checked = !newHabits[idx].checked;
    setHabits(newHabits);
  };

  // 주간 평균
  const last7 = sleepData.slice(-7);
  const weeklyAvg = last7.length ? (last7.reduce((sum,d)=>sum+d.hours,0)/last7.length).toFixed(1) : 0;

  return (
    <div className="app">
      <header className="header">
        <h1>🌌 슬리핏 (SleeFit)</h1>
        <p className="slogan">"잠 좀 자자, 슬리핏 하자!"</p>
      </header>

      {/* 오늘 점수 */}
      <section className="card score">
        <h2>오늘의 수면 점수</h2>
        <div
          className="circle"
          style={{
            background: `conic-gradient(#fcd34d 0deg ${score * 3.6}deg, #4f46e5 ${score * 3.6}deg 360deg)`
          }}
        >
          <span>{score}</span>
          <small>점</small>
        </div>
        <p className="sub-text">
          {todaySleep || 0}시간 / 목표 {goal}시간
        </p>
      </section>

      {/* 오늘 입력 */}
      <section className="card">
        <h2>오늘 수면 입력</h2>
        <label>
          수면 시간:
          <input
            type="number"
            value={todaySleep}
            onChange={e => setTodaySleep(e.target.value)}
          /> 시간
        </label>

        <h3>취침 습관 체크</h3>
        <ul>
          {habits.map((habit, idx) => (
            <li key={idx}>
              <input type="checkbox" checked={habit.checked} onChange={()=>toggleHabit(idx)} />
              {habit.text}
            </li>
          ))}
        </ul>
        <button onClick={saveToday}>저장</button>
      </section>

      {/* 목표 설정 */}
      <section className="card">
        <h2>🎯 목표 수면 시간</h2>
        <input
          type="number"
          value={goal}
          onChange={e => setGoal(Number(e.target.value))}
        /> 시간
      </section>

      {/* 주간 통계 */}
      <section className="card">
        <h2>📊 최근 7일 평균</h2>
        <p>{weeklyAvg}시간</p>
      </section>
    </div>
  );
}

export default App;
