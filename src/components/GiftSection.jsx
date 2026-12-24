export default function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <fieldset className="gift-section">
      <legend>Подарок</legend>

      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(event) => onChange({ isGift: event.target.checked })}
        />
        Это подарок
      </label>

      {isGift && (
        <label>
          Подпись на открытке:
          <input
            type="text"
            value={giftNote}
            onChange={(event) => onChange({ giftNote: event.target.value })}
          />
        </label>
      )}
    </fieldset>
  );
}
