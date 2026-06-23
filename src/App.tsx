/**
 * DriveNow - Car Rental Landing Page
 * Root component that composes all sections.
 */
import Header from "./components/Header";
import Hero from "./components/Hero";
import CarsSection from "./components/CarsSection";
import FeaturesSection from "./components/FeaturesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <CarsSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

