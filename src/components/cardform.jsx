export default function CardForm({ cardData, onChange, onSubmit, onCvcFocus, onCvcBlur }) {
  return (
    <form className="card-form" onSubmit={onSubmit}>
      <label>
        CARDHOLDER NAME
        <input
          type="text"
          name="name"
          placeholder="e.g. Jane Appleseed"
          value={cardData.name}
          onChange={onChange}
          required
        />
      </label>

      <label>
        CARD NUMBER
        <input
          type="text"
          name="number"
          placeholder="e.g. 1234 5678 9123 0000"
          value={cardData.number}
          onChange={onChange}
          maxLength="19"
          required
        />
      </label>

      <div className="row">
        <label>
          EXP. DATE (MM/YY)
          <div className="row">
            <input
              className="MM"
              type="text"
              name="month"
              placeholder="MM"
              value={cardData.month}
              onChange={onChange}
              maxLength="2"
              required
            />
            <input
              className="YY"
              type="text"
              name="year"
              placeholder="YY"
              value={cardData.year}
              onChange={onChange}
              maxLength="2"
              required
            />
          </div>
        </label>

        <label className="CVC">
          CVC
          <input
            type="text"
            name="cvc"
            placeholder="e.g. 123"
            value={cardData.cvc}
            onChange={onChange}
            maxLength="3"
            onFocus={onCvcFocus}
            onBlur={onCvcBlur}
            required
          />
        </label>
      </div>

      <button type="submit">Confirm</button>
    </form>
  );
}
