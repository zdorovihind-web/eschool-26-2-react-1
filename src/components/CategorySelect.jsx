const CATEGORIES = [
  { value: '', label: 'любая' },
  { value: 'wisdom', label: 'Мудрость' },
  { value: 'life', label: 'Жизнь' },
  { value: 'love', label: 'Любовь' },
  { value: 'humor', label: 'Юмор' },
  { value: 'success', label: 'Успех' },
  { value: 'courage', label: 'Смелость' },
  { value: 'happiness', label: 'Счастье' },
  { value: 'art', label: 'Искусство' },
  { value: 'freedom', label: 'Свобода' },
];

export default function CategorySelect({ value, onChange }) {
  return (
    <label className="category-select">
      Категория:{' '}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
    </label>
  );
}
