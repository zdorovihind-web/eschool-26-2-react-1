export default function Card({ title, description, color = '#ffffff', children }) {
  return (
    <div className="card" style={{ backgroundColor: color }}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}
