import icon from "../assets/icon.svg";

export default function Success({ onContinue }) {
  return (
    <section className="success">
      <img src={icon} alt="success" />
      <h2 className="h2">THANK YOU!</h2>
      <p>We’ve added your card details</p>
      <button className="btn" onClick={onContinue}>Continue</button>
    </section>
  );
}
