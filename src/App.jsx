import { useState } from "react";
import CardDisplay from "./components/cardDisplay";
import CardForm from "./components/cardform";
import Success from "./components/success";
import bgDesktop from "./assets/main-desktop.png";
import bgMobile from "./assets/main-mobile.png";
import "./App.css";


function App() {
  const [cardData, setCardData] = useState({
    name: "",
    number: "",
    month: "",
    year: "",
    cvc: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setCardData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitted(true);
  }

  return (
  <div className="container">
    <img src={bgDesktop} alt="" className="bg-desktop" />
    <img src={bgMobile} alt="" className="bg-mobile" />

    <main className="app">
      <CardDisplay cardData={cardData} />

      {isSubmitted ? (
        <Success />
      ) : (
        <CardForm
          cardData={cardData}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  </div>
);

}

export default App;
