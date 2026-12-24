export const initialBooks = [
  { id: 1, title: 'Мизери', author: 'Стивен Кинг', price: 350, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Зов Ктулху', author: 'Филипс Говард Лафкрафт', price: 440, qty: 0, type: 'ebook' },
  { id: 3, title: 'Особое мясо', author: 'Агустина Бастерика', price: 220, qty: 0, type: 'paper', cover: 'soft' },
];

export const PICKUP_POINTS = [
  'ул. Республики, 45',
  'Московский тракт, 108',
  'ул. Мельникайте, 106',
];

export const initialDelivery = {
  method: 'pickup',   // pickup | courier
  point: PICKUP_POINTS[0],
  address: '',
  giftWrap: false,
};
