import { useRef, useState } from 'react';
import CardList from './CardList';
import { initialCards, filterCards } from '../data/cards';

export default function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = filterCards(initialCards, query);

  function handleClear() {
    setQuery('');
    inputRef.current.focus();
  }

  return (
    <section className="cards-block">
      <h2>Карточки (контролируемый инпут)</h2>
      <div className="cards-filter">
        <input
          ref={inputRef}
          type="text"
          placeholder="Поиск по карточкам…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button onClick={handleClear} disabled={query === ''}>
          Очистить
        </button>
      </div>
      <CardList cards={filteredCards} />
    </section>
  );
}
