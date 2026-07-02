import { useState } from "react";
import QuoteCard from "./components/QuoteCard";
import quotes from "./data/quotes";
import "./styles/App.css";

function App() {
  const randomIndex = () =>
    Math.floor(Math.random() * quotes.length);

  const [quote, setQuote] = useState(
    quotes[randomIndex()]
  );

  const handleNewQuote = () => {
    let nextQuote = quotes[randomIndex()];

    while (nextQuote.text === quote.text) {
      nextQuote = quotes[randomIndex()];
    }

    setQuote(nextQuote);
  };

  return (
    <div className="app">

      <QuoteCard
        quote={quote}
        onNewQuote={handleNewQuote}
      />

    </div>
  );
}

export default App;