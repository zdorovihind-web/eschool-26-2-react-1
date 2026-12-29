export default function NameChangeButton({ onNameChange }) {
  return (
    <button className="name-btn" onClick={onNameChange}>
      Сменить имя
    </button>
  );
}
