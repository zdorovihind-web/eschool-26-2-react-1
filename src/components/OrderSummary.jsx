export default function OrderSummary({ booksCount, total }) {
  return (
    <div className="order-summary">
      <p>Всего книг: <strong>{booksCount}</strong></p>
      <p>Итого: <strong>{total} руб.</strong></p>
    </div>
  );
}
