import mahabharat from "../assets/mahabharat.png";
import Ramayana from "../assets/Ramayana.png";
import krsna from "../assets/krsna.png";
import muruga from "../assets/muruga.png";
import asura from "../assets/asura.png";
import kaliyug from "../assets/kaliyug.png";

const HISTORY_BOOKS = [
  {
    id: 101,
    title: "Mahabharata",
    author: "Vyasa",
    image: mahabharat,
    desc: "The monumental epic saga of dharma, duty, and the great war of Kurukshetra.",
    price: 499,
    originalPrice: 599,
    tag: "Epic History"
  },
  {
    id: 102,
    title: "Ramayana",
    author: "Valmiki",
    image: Ramayana,
    desc: "The sacred journey of Prince Rama, embodying virtue, loyalty, and righteousness.",
    price: 450,
    originalPrice: 550,
    tag: "Ancient Epic"
  },
  {
    id: 103,
    title: "Krsna",
    author: "A.C. Bhaktivedanta",
    image: krsna,
    desc: "Stories of the playfulness, mysticism, and timeless wisdom of Lord Krishna.",
    price: 399,
    originalPrice: 499,
    tag: "Sacred History"
  },
  {
    id: 104,
    title: "Muruga",
    author: "Various Authors",
    image: muruga,
    desc: "Exploring the legendary tales and historical significance of the warrior god Murugan.",
    price: 350,
    originalPrice: 450,
    tag: "Mythological History"
  },
  {
    id: 105,
    title: "Asura",
    author: "Anand Neelakantan",
    image: asura,
    desc: "The tale of the vanquished: Ramayana narrated from the perspective of Ravana and his people.",
    price: 299,
    originalPrice: 399,
    tag: "Alternative History"
  },
  {
    id: 106,
    title: "Kaliyug",
    author: "Various Scholars",
    image: kaliyug,
    desc: "A deep dive into the age of darkness, its prophecies, and its historical contexts.",
    price: 320,
    originalPrice: 400,
    tag: "Prophetic History"
  }
];

function HistoryPage({ setCurrentPage }) {
  return (
    <div className="category-page">
      <div className="category-banner history-banner">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          ← Back to Home
        </button>
        <div className="banner-text">
          <span className="subtitle-tag">EXPLORE THE PAST</span>
          <h1>History Collection</h1>
          <p>Uncover the stories of civilizations, leaders, wars, and cultural movements that shaped the world we live in today.</p>
        </div>
      </div>

      <div className="container">
        <div className="catalog-header">
          <h2>Available Titles ({HISTORY_BOOKS.length})</h2>
          <div className="divider"></div>
        </div>

        <div className="catalog-grid">
          {HISTORY_BOOKS.map((book) => (
            <div className="catalog-card" key={book.id}>
              <div className="card-image-wrapper">
                <span className="card-badge">{book.tag}</span>
                <img src={book.image} alt={book.title} className="card-img" />
              </div>
              <div className="card-info">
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

export default HistoryPage;
