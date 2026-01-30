import cardFront from "../assets/card-front.png";
import cardBack from "../assets/card-back.png";
import cardLogo from "../assets/card-logo.svg"; 

function CardDisplay({ cardData, }) {
  return (
    <div className="card-wrapper">
      <img src={cardBack} alt="card back" className="card-back" />
      <img src={cardLogo} alt="card logo" className="card-logo" />
      <div
        className="card-front"
        style={{ backgroundImage: `url(${cardFront})` }}
        >
        <p className="card-number">
          {cardData.number || "0000 0000 0000 0000"}
        </p>

        <div className="card-footer">
          <span>{cardData.name || "JANE APPLESEED"}</span>
          <span>
            {cardData.month || "00"}/{cardData.year || "00"}
          </span>
        </div>

      </div>
    </div>
  );
}

export default CardDisplay;
