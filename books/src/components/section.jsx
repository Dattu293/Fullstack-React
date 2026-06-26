import hero from "../assets/hero.png";
import mahabharat from "../assets/mahabharat.png";
import Ramayana from "../assets/Ramayana.png";
import power from "../assets/power.png";
import influence from "../assets/influence.png";
import mb from "../assets/mb.png";
import books from "../assets/books.png";
import library from "../assets/library.png";
import layout from "../assets/layout.png";
import krsna from "../assets/krsna.png";
import muruga from "../assets/muruga.png";
import asura from "../assets/asura.png";
import kaliyug from "../assets/kaliyug.png";
import think from "../assets/think.png";
import strategic from "../assets/strategic.png";
import human from "../assets/human.png";
import predict from "../assets/predict.png";
import history from "../assets/history.png";
import psychology from "../assets/psychology.png";
import bookshelf from "../assets/bookshelf.png";

function Section() {
    return(
        <div className="container" id="home">
            <div className="section">
                <div className="sectionRight">
                    <div className="FirstPage">
                        <p>Historical & Psycology</p>
                        <h1>Books </h1>
                        <p> Main Road, Kakinada,
                            Andra Pradesh,533450<br/>
                            Monday - Wednesday 9am - 7pm
                            Thursday - Saturday 9am - 8pm
                            Sunday 9am - 6pm
                        </p><br/>
                        <button className="click">View Collections</button>
                    </div>
                    
                </div>
                <div className="sectionLeft">
                    <img src={hero} alt="book image" className="hero"/>
                </div>
                
            </div>
            <div className="SecondPage" id="collections">
                <h1 className="content">We bring together the wisdom of history and the insights of psychology 
                in every book we offer</h1>
                <div className="collection">
                    <div className="top-1">
                       <span style={{ fontSize: 40, lineHeight: '30px', display: 'inline-block', width: 30, height: 40 }}>📜</span>
                        <h3>History Collection</h3>
                        <p>Uncover the stories of civilizations, leaders, <br/>wars, and cultural movements that shaped the world we live in today.</p>
                    </div>
                    <div className="top-2">
                        <span style={{ fontSize: 40, lineHeight: '30px', display: 'inline-block', width: 30, height: 40 }}>🧠</span>
                        <h3>Psychology Collection</h3>
                        <p>Learn about human behavior, emotions, <br/> memory, motivation,and the science behind the human mind.</p>
                    </div>
                    <div className="top-3">
                        <span style={{ fontSize: 40, lineHeight: '30px', display: 'inline-block', width: 30, height: 40 }}>📚</span>
                        <h3>Expert Authors</h3>
                        <p>Browse carefully selected books written<br/> by respected historians, psychologists, and researchers.</p>
                    </div>
                    <div className="top-4">
                        <span style={{ fontSize: 40, lineHeight: '30px', display: 'inline-block', width: 30, height: 40 }}>🚚</span>
                        <h3>Fast Delivery</h3>
                        <p>Get your favorite books delivered <br/>quickly and securely to your doorstep.</p>
                    </div>
                </div>
            </div>
            <div className="ThirdPage" id="best-sellers">
                <h1 className="most">MOST FAMOUS</h1>
                <div className="famous">
                    <div className="famous-1">
                        <img src={mahabharat} alt="book image"  className="pic"/>
                    </div>
                    <div className="famous-2">
                        <img src={Ramayana} alt="book image"  className="pic"/>
                    </div>
                    <div className="famous-3">
                        <img src={power} alt="book image"  className="pic"/>
                    </div>
                    <div className="famous-4">
                        <img src={influence} alt="book image"   className="pic"/>
                    </div>
                </div>
                
            </div>
            <div className="FourthPage" id="about-stall">
                <div className="leftSide">
                    <div>
                        <h1>ABOUT STALL</h1>
                        <p>"Where every book opens the door to a new world of 
                        knowledge and imagination." 📚✨</p>

                    </div>
                    <div className="leftTop">
                            <div className="book-sections">
                                <div className="section-item">Our Collection</div>
                                <div className="section-item">Featured Authors</div>

                                <div className="section-item">History Books</div>
                                <div className="section-item">Psychology Books</div>

                                <div className="section-item">New Arrivals</div>
                                <div className="section-item">Best Sellers</div>
                            </div> 
                    </div>
                    
                </div>
                   
                        
                <div className="rightSide">
                    <img src={mb} alt="book image"  className="pic"/>
                </div>
                
            </div>
            <div className="FifthPage">
                <div className="fifth-images-container">
                    <img src={books} alt="books gallery" className="image"/>
                    <img src={library} alt="books gallery"  className="picture"/>
                </div>
                <div className="gallery">
                    <div className="Explore">
                        <h2>
                            We've had one goal: to bring the most inspiring history and psychology books to every reader.
                        </h2><br/>
                        <p>Explore a carefully curated collection of books that uncover the stories of great civilizations, historical events,<br/> 
                        and the fascinating workings of the human mind. From timeless classics to modern bestsellers, our selection<br/> 
                        is designed to educate, inspire, and encourage lifelong learning for readers of all ages.</p>
                        <button className="explore-button">BROWSE BOOKS</button>
                    </div> 
                    
                </div>
                
            </div>
            <div className="SixthPage">
                <div className="sixth-left">
                    <img src={layout} alt="showcase image" className="heroic"/>
                </div>
                <div className="sixth-right">
                        <h2>History & Psychology Collection</h2><br/>
                        <h2 style={{ color: 'black' }}>Discover timeless knowledge through books <br/>that inspire and transform</h2><br/>
                        <p>From ancient empires and world-changing events to the science of thoughts, emotions, and behavior,<br/>
                           our collection brings together the best books for readers who love learning.<br/>
                           Discover titles that educate, inspire, and encourage critical thinking.</p><br/>
                        <ul className="list">
                            <li>✓ Explore world history, civilizations, and historical events</li>
                            <li>✓ Understand human behavior, emotions, and psychology</li>
                        </ul>
                        <button className="discover">DISCOVER BOOKS</button>
                </div>

            </div>
            <div className="SeventhPage" id="books-list">
                    <h1>History Books & Psychology Books</h1>
                    <div className="seventh">
                        
                        <div className="card" id="history-books">
                            <img src={krsna} alt="KRSNA" />
                            <h3>KRSNA</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={muruga} alt="MURUGA" />
                            <h3>MURUGA</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={asura} alt="ASURA" />
                            <h3>ASURA</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={kaliyug} alt="KALIYUG" />
                            <h3>KALIYUG</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        
                        <div className="card" id="psychology-books">
                            <img src={think} alt="THINK" />
                            <h3>THINKING, FAST & SLOW</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={strategic} alt="STRATEGIC" />
                            <h3>STRATEGIC EMOTIONAL INVOLVEMENT</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={human} alt="HUMAN" />
                            <h3>THE LAWS OF HUMAN NATURE</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                        <div className="card">
                            <img src={predict} alt="PREDICT" />
                            <h3>PREDICTABLY IRRATIONAL</h3>
                            <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                            <a href="#">more</a>
                        </div>
                    </div>
            </div>
            <div className="EighthPage" id="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonials">
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>STELLA LARSON</h4>
                    </div>
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>NICK JHONSON</h4>
                    </div>
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>OLGA IVANOVA</h4>
                    </div>
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>PAUL HUDSON</h4>
                    </div>
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>CASH HUDSON</h4>
                    </div>
                    <div className="testimonial-card">
                    <span className="quote">"</span>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    <h4>MIKE PERRY</h4>
                    </div>
                </div>
            </div>

            <div className="NinthPage" id="new-arrivals">
                <div className="gallery-2">
                    <div className="gallery-item">
                    <img src={history} alt="History" />
                    <h3>History Books</h3>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    </div>
                    <div className="gallery-item">
                    <img src={psychology} alt="PSYCHOLOGY" />
                    <h3>Psychology Books</h3>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    </div>
                    <div className="gallery-item">
                    <img src={bookshelf} alt="BOOKSHELF" />
                    <h3>Best Sellers & Classics</h3>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
export default Section;