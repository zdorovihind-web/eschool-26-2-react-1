export default function QuoteCard({ quote }) {
  return (
    <figure className="quote-card">
      <blockquote>«{quote.quote}»</blockquote>
      <figcaption>— {quote.author}</figcaption>
    </figure>
  );
}
