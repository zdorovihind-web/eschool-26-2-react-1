export default function BookCard({ book, onChange }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__price">{book.price} руб.</p>

      <div className="qty-controls">
        <button type="button" onClick={() => onChange({ qty: book.qty - 1 })} disabled={book.qty === 0}>
          −
        </button>
        <span>{book.qty}</span>
        <button type="button" onClick={() => onChange({ qty: book.qty + 1 })}>
          +
        </button>
      </div>

      <label>
        <input
          type="radio"
          name={`type-${book.id}`}
          checked={book.type === 'paper'}
          onChange={() => onChange({ type: 'paper' })}
        />
        Бумажная
      </label>
      <label>
        <input
          type="radio"
          name={`type-${book.id}`}
          checked={book.type === 'ebook'}
          onChange={() => onChange({ type: 'ebook' })}
        />
        Электронная
      </label>

      {book.type === 'paper' && (
        <label>
          Обложка:
          <select
            value={book.cover}
            onChange={(event) => onChange({ cover: event.target.value })}
          >
            <option value="soft">Мягкая (+0 руб.)</option>
            <option value="hard">Твёрдая (+200 руб.)</option>
          </select>
        </label>
      )}
    </div>
  );
}
