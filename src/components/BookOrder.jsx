import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';
import { initialBooks, initialDelivery } from '../constants';

export default function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);
  const [order, setOrder] = useState(null);

 
  const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

  const total = books.reduce((sum, book) => {
    const coverSurcharge = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
    return sum + book.qty * (book.price + coverSurcharge);
  }, 0) + (delivery.method === 'courier' && delivery.giftWrap ? 100 : 0);

 
  const updateBook = (id, patch) => {
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== id) return book;
        const next = { ...book, ...patch };
        if (next.qty < 0) next.qty = 0; 
        return next;
      }),
    );
    setSent(false);
  };

  const updateDelivery = (patch) => {
    setDelivery((prev) => ({ ...prev, ...patch }));
    setSent(false);
  };

  const updateGift = (patch) => {
    if ('isGift' in patch) setIsGift(patch.isGift);
    if ('giftNote' in patch) setGiftNote(patch.giftNote);
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setOrder({
      books: books
        .filter((book) => book.qty > 0)
        .map(({ id, title, author, price, qty, type, cover }) => ({
          id,
          title,
          author,
          price,
          qty,
          type,
          cover: type === 'paper' ? cover : null,
        })),
      delivery,
      gift: isGift ? { giftNote } : null,
      booksCount,
      total,
    });
    setSent(true);
  };

  const handleReset = () => {
    setBooks(initialBooks.map((book) => ({ ...book })));
    setDelivery(initialDelivery);
    setIsGift(false);
    setGiftNote('');
    setSent(false);
    setOrder(null);
  };

  return (
    <section className="book-order">
      <h2>Заказ книг</h2>

      <form onSubmit={handleSubmit}>
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onChange={(patch) => updateBook(book.id, patch)}
          />
        ))}

        <DeliveryOptions delivery={delivery} onChange={updateDelivery} />

        <GiftSection isGift={isGift} giftNote={giftNote} onChange={updateGift} />

        <OrderSummary booksCount={booksCount} total={total} />

        <button type="submit" disabled={booksCount === 0}>
          Оформить заказ
        </button>
        <button type="button" onClick={handleReset}>
          Сбросить
        </button>
      </form>

      {sent && (
        <div className="order-result">
          <h3>Заказ отправлен!</h3>
          <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}
