import { useRef, useState } from 'react';
import CardList from './CardList';
import { initialCards, filterCards } from '../data/cards';

export default function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = filterCards(initialCards, query);

  function handleChange(event) {
    setQuery(event.target.value);
  }

  function handleClear() {
    setQuery('');
    inputRef.current.value = '';
    inputRef.current.focus();
  }

  return (
    <section className="cards-block">
      <h2>Карточки (неконтролируемый инпут)</h2>
      <div className="cards-filter">
        <input
          ref={inputRef}
          type="text"
          placeholder="Поиск по карточкам…"
          onChange={handleChange}
        />
        <button onClick={handleClear}>
          Очистить
        </button>
      </div>
      <CardList cards={filteredCards} />
    </section>
  );
}
