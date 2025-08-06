import { useEffect, useState } from 'react';
import './App.css';
function App() {
  const [ism, setIsm] = useState('name');
  const [randomNumber, setRandomNumber] = useState(0);
  const [today, setToday] = useState('');
  const [isNight, setIsNight] = useState(false);
  useEffect(() => {
    const userName = prompt("Ismingizni kiriting:");
    if (userName) {
      setIsm(userName);
    }
    const rand = Math.floor(Math.random() * 101);
    setRandomNumber(rand);
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const formattedDate = `${day}.${month}.${year}`;
    setToday(formattedDate);
    const hour = now.getHours();
    if (hour >=18 || hour < 13) {
      setIsNight(true);
    }
  }, []);
  return (
    <div className={isNight ? 'night' : 'day'}>
  <div className="card">
    <p>Hello my name is: <span className="highlight">{ism}</span></p>
    <p>This is the day: <span className="highlight">{today}</span></p>
    <p>A random number from 0 to 100:</p>
    <div className="number">{randomNumber}</div>
  </div>
</div>

  );
}
export default App;