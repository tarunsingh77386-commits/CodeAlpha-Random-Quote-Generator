import { Quote, RefreshCw } from "lucide-react";
import "../styles/QuoteCard.css";

function QuoteCard({ quote, onNewQuote }) {
  return (
    <div className="quote-card" key={quote.text}>
      <div className="quote-icon">
        <Quote size={42} />
      </div>

      <h1 className="quote-title">
        Quote of the Day
      </h1>

      <p className="quote-text">
        "{quote.text}"
      </p>

      <h3 className="quote-author">
        — {quote.author}
      </h3>

      <button
        className="new-quote-btn"
        onClick={onNewQuote}
      >
        <RefreshCw size={18} />
        Generate New Quote
      </button>
    </div>
  );
}

export default QuoteCard;