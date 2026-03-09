import './App.css';
import Header from './Components/Header';
import Routing from './Components/Routing';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <ScrollToTop />
      <Header/>
      <main className="flex-grow">
        <Routing />
      </main>
      <Footer />
    </div>
  );
}

export default App;
