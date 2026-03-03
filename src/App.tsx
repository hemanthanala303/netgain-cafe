import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased text-cafe-charcoal bg-gray-50">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Experience />
      <Testimonials />
      <Gallery />
      <Reservation />
      <Footer />
    </div>
  );
}
