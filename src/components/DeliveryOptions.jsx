import { PICKUP_POINTS } from '../constants';

export default function DeliveryOptions({ delivery, onChange }) {
  return (
    <fieldset className="delivery-options">
      <legend>Способ получения</legend>

      <label>
        <input
          type="radio"
          name="delivery-method"
          checked={delivery.method === 'pickup'}
          onChange={() => onChange({ method: 'pickup' })}
        />
        Самовывоз
      </label>
      <label>
        <input
          type="radio"
          name="delivery-method"
          checked={delivery.method === 'courier'}
          onChange={() => onChange({ method: 'courier' })}
        />
        Курьер
      </label>

      {delivery.method === 'pickup' && (
        <label>
          Пункт выдачи:
          <select
            value={delivery.point}
            onChange={(event) => onChange({ point: event.target.value })}
          >
            {PICKUP_POINTS.map((point) => (
              <option key={point} value={point}>
                {point}
              </option>
            ))}
          </select>
        </label>
      )}

      {delivery.method === 'courier' && (
        <>
          <label>
            Адрес:
            <input
              type="text"
              value={delivery.address}
              onChange={(event) => onChange({ address: event.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(event) => onChange({ giftWrap: event.target.checked })}
            />
            Подарочная упаковка (+100 руб.)
          </label>
        </>
      )}
    </fieldset>
  );
}
