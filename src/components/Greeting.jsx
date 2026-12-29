export default function Greeting({ name, isNameChanged }) {
  return (
    <p className="greeting">
      {isNameChanged
        ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
        : `Привет, ${name}!`}
    </p>
  );
}
