import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SunArc from "./components/SunArc";
import WhySolar from "./components/WhySolar";
import Solutions from "./components/Solutions";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative">
      <SunArc />
      <Navbar />
      <main>
        <Hero />
        <WhySolar />
        <Solutions />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
