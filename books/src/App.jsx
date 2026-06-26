import { useState } from 'react'
import Header from './components/header.jsx'
import Section from './components/section.jsx'
import Footer from './components/footer.jsx'
import HistoryPage from './components/HistoryPage.jsx'
import PsychologyPage from './components/PsychologyPage.jsx'
import BestSellersPage from './components/BestSellersPage.jsx'
import NewArrivalsPage from './components/NewArrivalsPage.jsx'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'history':
        return <HistoryPage setCurrentPage={setCurrentPage} />;
      case 'psychology':
        return <PsychologyPage setCurrentPage={setCurrentPage} />;
      case 'bestsellers':
        return <BestSellersPage setCurrentPage={setCurrentPage} />;
      case 'newarrivals':
        return <NewArrivalsPage setCurrentPage={setCurrentPage} />;
      case 'home':
      default:
        return <Section setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content-area">
        {renderContent()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  )
}

export default App;
