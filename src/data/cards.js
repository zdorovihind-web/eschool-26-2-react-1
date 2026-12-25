export const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка её вещества весит миллиарды тонн.' },
  { id: 4, title: 'Байкал', description: 'Самое глубокое озеро планеты — больше полутора километров.' },
  { id: 5, title: 'Комета Галлея', description: 'Возвращается к Земле примерно раз в 76 лет.' },
  { id: 6, title: 'Осьминог', description: 'Имеет три сердца и голубую кровь.' },
  { id: 7, title: 'Молния', description: 'Разогревает воздух вокруг себя до 30 000 градусов.' },
  { id: 8, title: 'Муравьи', description: 'Переносят груз в 50 раз тяжелее собственного тела.' },
];

export function filterCards(cards, query) {
  const q = query.trim().toLowerCase();
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(q) ||
      card.description.toLowerCase().includes(q)
  );
}
