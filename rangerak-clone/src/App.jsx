import Header from './components/Header';
import Hero from './components/Hero';
import Developments from './components/Developments';
import WaterfrontMasters from './components/WaterfrontMasters';
import RangeDevelopments from './components/RangeDevelopments';
import LuxuryVillas from './components/LuxuryVillas';
import Footer from './components/Footer';
import FloatingButton from './components/FloatingButton';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Developments />
        <WaterfrontMasters />
        <RangeDevelopments />
        <LuxuryVillas />
      </main>
      <Footer />
      <FloatingButton />
    </div>
  )
}

export default App
