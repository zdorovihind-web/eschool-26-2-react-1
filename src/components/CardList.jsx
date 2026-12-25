import Card from './Card';

export default function CardList({ cards }) {
  if (cards.length === 0) {
    return <p className="cards-empty">Ничего не найдено</p>;
  }

  return (
    <div className="card-list">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
}
