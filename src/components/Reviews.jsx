import reviews from "../data/customerreviews.js";

export default function Reviews() {
  return (
    <section className="py-2">
      <h3 className="text-center mb-4">What Our Customers Say</h3>

      <div id="reviewCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
        {/* Dots */}
        <div className="carousel-indicators">
          {reviews.map((r, index) => (
            <button
              key={r.id}
              type="button"
              data-bs-target="#reviewCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-label={`Review ${index + 1}`}
            ></button>
          ))}
        </div>

        {/* Slides */}
        <div className="carousel-inner">
          {reviews.map((r, index) => (
            <div key={r.id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
              <div className="review-card mx-auto text-center">
                <p className="review-text">"{r.review}"</p>
                <h5>{r.name}</h5>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button className="carousel-control carousel-control-prev" type="button" data-bs-target="#reviewCarousel" data-bs-slide="prev">
          <span className="control-arrow carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control carousel-control-next" type="button" data-bs-target="#reviewCarousel" data-bs-slide="next">
          <span className="control-arrow carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
}