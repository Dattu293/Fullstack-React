import kaliyug from "../assets/kaliyug.png";
import asura from "../assets/asura.png";
import predict from "../assets/predict.png";
import strategic from "../assets/strategic.png";
import bookshelfImg from "../assets/bookshelf.png";

const NEW_ARRIVALS = [
  {
    id: 401,
    title: "Kaliyug",
    author: "Various Scholars",
    image: kaliyug,
    desc: "A deep dive into the age of darkness, its prophecies, and its historical contexts.",
    price: 320,
    originalPrice: 400,
    released: "June 2026",
    badge: "Just Arrived"
  },
  {
    id: 402,
    title: "Asura",
    author: "Anand Neelakantan",
    image: asura,
    desc: "The tale of the vanquished: Ramayana narrated from the perspective of Ravana and his people.",
    price: 299,
    originalPrice: 399,
    released: "May 2026",
    badge: "New Release"
  },
  {
    id: 403,
    title: "Predictably Irrational",
    author: "Dan Ariely",
    image: predict,
    desc: "Exposing the systematic, predictable forces that drive us to make irrational decisions in daily life.",
    price: 399,
    originalPrice: 499,
    released: "May 2026",
    badge: "New Print"
  },
  {
    id: 404,
    title: "Strategic Emotional Involvement",
    author: "Various Authors",
    image: strategic,
    desc: "A comprehensive manual to mastering emotional intelligence, boundary control, and relational dynamics.",
    price: 340,
    originalPrice: 420,
    released: "April 2026",
    badge: "New Release"
  },
  {
    id: 405,
    title: "Timeless Bookshelf Guide",
    author: "Academic Panel",
    image: bookshelfImg,
    desc: "An editorial companion listing the 100 essential works of history and psychology everyone should own.",
    price: 199,
    originalPrice: 250,
    released: "March 2026",
    badge: "Exclusive"
  }
];

function NewArrivalsPage({ setCurrentPage }) {
  return (
    <div className="category-page">
      <div className="category-banner newarrivals-banner">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          ← Back to Home
        </button>
        <div className="banner-text">
          <span className="subtitle-tag">FRESH OFF THE PRESS</span>
          <h1>New Arrivals</h1>
          <p>Discover our latest acquisitions in the fields of cognitive development, history, and human behavioral research.</p>
        </div>
      </div>

      <div className="container">
        <div className="catalog-header">
          <h2>New Additions ({NEW_ARRIVALS.length})</h2>
          <div className="divider"></div>
        </div>

        <div className="catalog-grid">
          {NEW_ARRIVALS.map((book) => (
            <div className="catalog-card" key={book.id}>
              <div className="card-image-wrapper">
                <span className="card-badge newarrival-badge">{book.badge}</span>
                <img src={book.image} alt={book.title} className="card-img" />
              </div>
              <div className="card-info">
                <span className="card-date">Released: {book.released}</span>
                <span className="card-author">By {book.author}</span>
                <h3>{book.title}</h3>
                <p className="card-desc">{book.desc}</p>
                <div className="card-bottom">
                  <div className="card-price">
                    <span className="original">₹{book.originalPrice}</span>
                    <span className="current">₹{book.price}</span>
                  </div>
                  <button className="add-to-cart-btn" onClick={() => alert(`${book.title} added to cart! (Demo)`)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewArrivalsPage;
