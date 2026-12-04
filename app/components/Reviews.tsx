"use client";

type ReviewsProps = {
  productId: string;
  productName: string;
};

const reviews = [
  {
    author: "Jordan M.",
    title: "Exactly what I needed",
    body: "Thoughtful details, solid build quality, and it feels great in everyday use.",
  },
  {
    author: "Casey R.",
    title: "A dependable upgrade",
    body: "Comfortable, well made, and easy to recommend after a few weeks of use.",
  },
];

export default function Reviews({ productId, productName }: ReviewsProps) {
  return (
    <section className="reviews" aria-labelledby={`reviews-${productId}`}>
      <h2 className="reviews-heading" id={`reviews-${productId}`}>
        Sample reviews for {productName}
      </h2>
      <div className="reviews-summary">
        <span className="reviews-score">Review preview</span>
        <span className="section-count">Illustrative sample content</span>
      </div>
      <div className="review-list">
        {reviews.map((review) => (
          <article className="review" key={review.author}>
            <span className="section-count">Example review</span>
            <h3>{review.title}</h3>
            <p>{review.body}</p>
            <p>— {review.author}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
