export default function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
  return (
    <div className="timer-controls">
      <button className="button button-primary" onClick={onToggle}>
        {isRunning ? 'Стоп' : 'Старт'}
      </button>
      <button className="button" onClick={onBack}>−5 сек</button>
      <button className="button" onClick={onForward}>+5 сек</button>
      <button className="button button-secondary" onClick={onReset}>Сброс</button>
    </div>
  );
}
