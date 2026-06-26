import { useState } from 'react';

function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleNavigateToSection = (e, sectionId) => {
    e.preventDefault();
    setCurrentPage('home');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleSubmit = () => {
    if (email.trim() !== '') {
      setShowToast(true);
      setEmail('');
      setTimeout(() => setShowToast(false), 3000);
    }
  };

//   const [email, setEmail] = useState('');
//   const [showToast, setShowToast] = useState(false);

//   const handleSubmit = () => {
//     if (email.trim() !== '') {
//       setShowToast(true);
//       setEmail('');
//       setTimeout(() => setShowToast(false), 3000);
//     }
//     };

  return (
    <div>
            <div className="TenthPage" id="contact">
        <div className="footer">
            <div className="footer-left">
            <h3>Sign up for the newsletter</h3>
            <p>Want to be the first to read our news? Subscribe to the newsletter to keep abreast of all events.</p>
            
            <div className="newsletter">
                <input 
                type="email" 
                placeholder="Enter a valid email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={handleSubmit}>SUBMIT</button>
            </div>

            {showToast && (
                <div className="toast">
                <span>Thank you! Your message has been sent.</span>
                <button className="toast-close" onClick={() => setShowToast(false)}>x</button>
                </div>
            )}

            <div className="social-icons">
                <a href="#">f</a>
                <a href="#">t</a>
                <a href="#">ig</a>
                <a href="#">in</a>
                <a href="#">p</a>
            </div>
            </div>

            <div className="footer-right">
            <h3>Hours & Location</h3>
            <p className="address">Main Road,Kakinada<br/>Andra Pradesh,533450</p>
            <p className="phone">9182762268</p>
            <p className="hours">Monday - Sunday<br/>7:00am - 8:00pm</p>
            
            </div>
        </div>
        </div>

        <div className="FooterPage">
            <div className="footer-logo">
                <p className="tagline">KNOWLEDGE & MIND</p>
                <h2>BOOKS</h2>
                <p className="since">SINCE 2018</p>
            </div>

            <div className="footer">
                <div className="footer-col">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="#about-stall" onClick={(e) => handleNavigateToSection(e, 'about-stall')}>About Us</a></li>
                    <li><a href="#collections" onClick={(e) => handleNavigateToSection(e, 'collections')}>Collections</a></li>
                    <li><a href="#home" onClick={(e) => handleNavigateToSection(e, 'home')}>Visit Us</a></li>
                    <li><a href="#testimonials" onClick={(e) => handleNavigateToSection(e, 'testimonials')}>Testimonials</a></li>
                </ul>
                </div>

                <div className="footer-col">
                <h3>Help</h3>
                <ul>
                    <li><a href="#home" onClick={(e) => handleNavigateToSection(e, 'home')}>FAQs</a></li>
                    <li><a href="#collections" onClick={(e) => handleNavigateToSection(e, 'collections')}>Shipping</a></li>
                    <li><a href="#contact" onClick={(e) => handleNavigateToSection(e, 'contact')}>Contact Us</a></li>
                    <li><a href="#contact" onClick={(e) => handleNavigateToSection(e, 'contact')}>Have Your Say</a></li>
                </ul>
                </div>

                <div className="footer-col">
                <h3>Get In Touch</h3>
                <ul>
                    <li>📍 Main Road,Kakinada,Andra Pradesh,533450</li>
                    <li>✉ hi@bookstore.com</li>
                    <li>📞 9182762268</li>
                </ul>
                </div>

                <div className="footer-col subscribe">
                <h3>Subscribe</h3>
                <input 
                    type="email" 
                    placeholder="Enter a valid email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={handleSubmit}>SEND A MESSAGE</button>
                
                {showToast && (
                    <div className="toast">
                    <span>Thank you! Your message has been sent.</span>
                    <button className="toast-close" onClick={() => setShowToast(false)}>x</button>
                    </div>
                )}
                </div>
            </div>


            <div className="social-bottom">
                <a href="#">f</a>
                <a href="#">X</a>
                <a href="#">ig</a>
            </div>
        </div>
    </div>
    
    
  );
}

export default Footer;