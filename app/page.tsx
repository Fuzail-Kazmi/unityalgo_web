import { Header } from '../components/header';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Toaster } from "react-hot-toast";

export default function HomePage() {
  return (

    <div className="min-h-screen">
      <Header />
      <Hero />
      <main>
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
