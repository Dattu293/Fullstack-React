import mahabharat from "../assets/mahabharat.png";
import power from "../assets/power.png";
import influence from "../assets/influence.png";
import think from "../assets/think.png";
import human from "../assets/human.png";

const BEST_SELLERS = [
  {
    id: 301,
    title: "Mahabharata",
    author: "Vyasa",
    image: mahabharat,
    desc: "The monumental epic saga of dharma, duty, and the great war of Kurukshetra.",
    price: 499,
    originalPrice: 599,
    rank: "#1 Bestseller",
    rating: "★★★★★ (4.9)"
  },
  {
    id: 302,
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    image: power,
    desc: "Amoral, cunning, ruthless, and instructive, this multi-million-copy bestseller is the definitive guide.",
    price: 450,
    originalPrice: 550,
    rank: "#2 Bestseller",
    rating: "★★★★★ (4.8)"
  },
  {
    id: 303,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    image: think,
    desc: "A masterpiece explaining the dual-system mind: the fast, intuitive System 1 and the slow, logical System 2.",
    price: 499,
    originalPrice: 650,
    rank: "#3 Bestseller",
    rating: "★★★★★ (4.8)"
  },
  {
    id: 304,
    title: "Influence: Science and Practice",
    author: "Robert B. Cialdini",
    image: influence,
    desc: "The classic text on persuasion, detailing the six universal principles that drive compliance.",
    price: 380,
    originalPrice: 480,
    rank: "Classic Gold",
    rating: "★★★★★ (4.7)"
  },
  {
    id: 305,
    title: "The Laws of Human Nature",
    author: "Robert Greene",
    image: human,
    desc: "A brilliant guide detailing the hidden motives, behaviors, and patterns driving human interaction.",
    price: 450,
    originalPrice: 599,
    rank: "Most Popular",
    rating: "★★★★★ (4.8)"
  }
];

function BestSellersPage({ setCurrentPage }) {
  return (
    <div className="category-page">
      <div className="category-banner bestseller-banner">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          ← Back to Home
        </button>
        <div className="banner-text">
          <span className="subtitle-tag">MOST POPULAR CHOICES</span>
          <h1>Best Sellers</h1>
          <p>Explore bookstore-wide favorites that have inspired millions of readers worldwide with timeless knowledge.</p>
        </div>
      </div>

      <div className="container">
        <div className="catalog-header">
          <h2>Top Sellers ({BEST_SELLERS.length})</h2>
          <div className="divider"></div>
        </div>

        <div className="catalog-grid">
          {BEST_SELLERS.map((book) => (
            <div className="catalog-card" key={book.id}>
              <div className="card-image-wrapper">
                <span className="card-badge bestseller-badge">{book.rank}</span>
                <img src={book.image} alt={book.title} className="card-img" />
              </div>
              <div className="card-info">
                <span className="card-rating">{book.rating}</span>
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

export default BestSellersPage;
