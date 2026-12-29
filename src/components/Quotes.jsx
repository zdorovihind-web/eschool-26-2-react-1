import { useEffect, useRef, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);

  const prevDeps = useRef(null);

  useEffect(() => {
    const prev = prevDeps.current;
    const isInitialLoad =
      !prev || (prev.category === category && prev.requestId === requestId);
    prevDeps.current = { category, requestId };

    const controller = new AbortController();

    const url = isInitialLoad
      ? '/api/quoteoftheday'
      : `/api/randomquotes${category ? `?categories=${category}` : ''}`;

    setStatus('loading');
    setError('');

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`сервер ответил ошибкой ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setQuote(data[0]);
        setStatus('done');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      });

    return () => controller.abort();
  }, [category, requestId]);

  const handleRandom = () => {
    setCategory('');
    setRequestId((id) => id + 1);
  };

  const handleRetry = () => setRequestId((id) => id + 1);

  return (
    <section className="section quotes">
      <h2>Цитаты</h2>

      <div className="quotes-toolbar">
        <CategorySelect value={category} onChange={setCategory} />
        <button className="button" onClick={handleRandom}>
          Получить случайную цитату
        </button>
      </div>

      {status === 'loading' && <p className="quotes-status">Загрузка…</p>}

      {status === 'error' && (
        <div className="quotes-error">
          <p>Не удалось загрузить цитату: {error}</p>
          <button className="button" onClick={handleRetry}>Повторить</button>
        </div>
      )}

      {status === 'done' && quote && <QuoteCard quote={quote} />}
    </section>
  );
}
