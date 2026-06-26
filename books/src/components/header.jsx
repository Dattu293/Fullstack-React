import { useState } from "react";
import Cart from "./Cart.jsx";

import hero from "../assets/hero.png";
import head from "../assets/head.png";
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

function Header({ currentPage, setCurrentPage }) {
    const [showSearch, setShowSearch] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleNavigateToSection = (e, sectionId) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        if (currentPage !== 'home') {
            setCurrentPage('home');
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 150);
        } else {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handlePageRedirect = (e, pageKey) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        setIsDropdownOpen(false);
        setCurrentPage(pageKey);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <div className="header">
                <h1 className="head">
                    <a href="#home" onClick={(e) => handleNavigateToSection(e, 'home')}>BOOKS</a>
                </h1>

                <ul className={`text ${isMobileMenuOpen ? "open" : ""}`}>
                    <li>
                        <a href="#home" onClick={(e) => handleNavigateToSection(e, 'home')}>Home</a>
                    </li>
                    <li 
                        className={`dropdown ${isDropdownOpen ? "open" : ""}`}
                        onMouseEnter={() => setIsDropdownOpen(true)}
                        onMouseLeave={() => setIsDropdownOpen(false)}
                        onClick={(e) => {
                            if (window.innerWidth <= 768) {
                                e.stopPropagation();
                                setIsDropdownOpen(!isDropdownOpen);
                            }
                        }}
                    >
                        Pages <span className="dropdown-arrow">▼</span>
                        <ul className="dropdown-menu">
                            <li>
                                <a href="/history" onClick={(e) => handlePageRedirect(e, 'history')}>History Books</a>
                            </li>
                            <li>
                                <a href="/psychology" onClick={(e) => handlePageRedirect(e, 'psychology')}>Psychology Books</a>
                            </li>
                            <li>
                                <a href="/bestsellers" onClick={(e) => handlePageRedirect(e, 'bestsellers')}>Best Sellers</a>
                            </li>
                            <li>
                                <a href="/newarrivals" onClick={(e) => handlePageRedirect(e, 'newarrivals')}>New Arrivals</a>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <a href="#collections" onClick={(e) => handleNavigateToSection(e, 'collections')}>Collections</a>
                    </li>
                    <li>
                        <a href="#contact" onClick={(e) => handleNavigateToSection(e, 'contact')}>Contact Us</a>
                    </li>
                </ul>
                
                <div className="header-actions">
                    <div className="search-container">
                        {showSearch && (
                            <input
                                type="text"
                                id="title"
                                placeholder="Search books..."
                            />
                        )}
                        <button
                            className="search-btn"
                            onClick={() => setShowSearch(!showSearch)}
                        >
                            🔍
                        </button>
                    </div>

                    <button className="cart-btn" onClick={() => setShowCart(true)}>
                        🛒
                    </button>

                    <button 
                        className="mobile-menu-toggle" 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {showCart && <Cart onClose={() => setShowCart(false)} />}
        </>
    );
}

export default Header;