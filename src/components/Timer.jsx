import { useEffect, useState } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

const STEP = 5;

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const shift = (delta) => setSeconds((s) => Math.max(0, s + delta));

  return (
    <section className="section timer">
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={() => setIsRunning((running) => !running)}
        onBack={() => shift(-STEP)}
        onForward={() => shift(STEP)}
        onReset={() => setSeconds(0)}
      />
    </section>
  );
}
