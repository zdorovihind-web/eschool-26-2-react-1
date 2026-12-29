import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import Card from './Card';

const NAMES = ['Алиса', 'Иван', 'Мария', 'Олег', 'Софья', 'Тимур', 'Полина'];

function getRandomName(exclude) {
  let next;
  do {
    next = NAMES[Math.floor(Math.random() * NAMES.length)];
  } while (next === exclude);
  return next;
}

export default function Container() {
  const [name, setName] = useState(() => getRandomName());
  const [isNameChanged, setIsNameChanged] = useState(false);

  const handleNameChange = () => {
    setName((prev) => getRandomName(prev));
    setIsNameChanged(true);
  };

  return (
    <main className="container">
      <Greeting name={name} isNameChanged={isNameChanged} />
      <NameChangeButton onNameChange={handleNameChange} />

      <div className="cards-row">
        <Card title="Книги" description="Здесь будет заказ книг" color="#ffe0e0">
          <span>📚</span>
        </Card>
        <Card title="Каталог" description="Карточки с фильтром" color="#e0f0ff" />
        <Card title="Таймер" description="Счётчик секунд" color="#eaffd0" />
        <Card title="Цитаты" description="Случайная цитата" color="#fff3d0">
          <em>«Учиться никогда не поздно»</em>
        </Card>
        <Card title="Заметка" description="Без дополнительного контента" color="#f0e0ff" />
        <Card title="Шестая" description="И снова с children" color="#d0fff4">
          <button type="button">Просто кнопка</button>
        </Card>
      </div>
    </main>
  );
}
