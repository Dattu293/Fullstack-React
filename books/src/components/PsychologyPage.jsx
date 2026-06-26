import think from "../assets/think.png";
import strategic from "../assets/strategic.png";
import human from "../assets/human.png";
import predict from "../assets/predict.png";
import influence from "../assets/influence.png";
import psychologyImg from "../assets/psychology.png";

const PSYCHOLOGY_BOOKS = [
  {
    id: 201,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    image: think,
    desc: "A masterpiece explaining the dual-system mind: the fast, intuitive System 1 and the slow, logical System 2.",
    price: 499,
    originalPrice: 650,
    tag: "Cognitive Science"
  },
  {
    id: 202,
    title: "The Laws of Human Nature",
    author: "Robert Greene",
    image: human,
    desc: "A brilliant guide detailing the hidden motives, behaviors, and patterns driving human interaction.",
    price: 450,
    originalPrice: 599,
    tag: "Human Behavior"
  },
  {
    id: 203,
    title: "Predictably Irrational",
    author: "Dan Ariely",
    image: predict,
    desc: "Exposing the systematic, predictable forces that drive us to make irrational decisions in daily life.",
    price: 399,
    originalPrice: 499,
    tag: "Behavioral Economics"
  },
  {
    id: 204,
    title: "Influence: Science and Practice",
    author: "Robert B. Cialdini",
    image: influence,
    desc: "The classic text on persuasion, detailing the six universal principles that drive compliance.",
    price: 380,
    originalPrice: 480,
    tag: "Social Influence"
  },
  {
    id: 205,
    title: "Strategic Emotional Involvement",
    author: "Various Authors",
    image: strategic,
    desc: "A comprehensive manual to mastering emotional intelligence, boundary control, and relational dynamics.",
    price: 340,
    originalPrice: 420,
    tag: "Emotional Intelligence"
  },
  {
    id: 206,
    title: "Introduction to Psychology",
    author: "Academic Press",
    image: psychologyImg,
    desc: "A baseline introduction to classical theories of memory, motivation, and mental growth.",
    price: 299,
    originalPrice: 350,
    tag: "General Psychology"
  }
];

function PsychologyPage({ setCurrentPage }) {
  return (
    <div className="category-page">
      <div className="category-banner psychology-banner">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          ← Back to Home
        </button>
        <div className="banner-text">
          <span className="subtitle-tag">UNDERSTAND THE MIND</span>
          <h1>Psychology Collection</h1>
          <p>Learn about human behavior, emotions, memory, motivation, and the science behind the human mind.</p>
        </div>
      </div>

      <div className="container">
        <div className="catalog-header">
          <h2>Available Titles ({PSYCHOLOGY_BOOKS.length})</h2>
          <div className="divider"></div>
        </div>

        <div className="catalog-grid">
          {PSYCHOLOGY_BOOKS.map((book) => (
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

export default PsychologyPage;
