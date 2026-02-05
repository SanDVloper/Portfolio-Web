import Hero from "../components/hero";
import Portfolio from "../components/portofolio";
import Services from "../components/service";
import Hobbies from "../components/hobbies";
import Contact from "../components/contact";
import History from "../components/history";
import ContactForm from '../components/contactForm';
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-cyber-black overflow-hidden">
      <Hero />
      
      <Portfolio />
      
      <Services />

      <Hobbies />

      <Contact />
      
      <History />
      
      <footer className="py-8 text-center border-t border-slate-800 bg-black text-slate-600 text-sm">
        <p>Designed & Built by <span className="text-cyber-primary">Santa.Dev</span> © 2026</p>
      </footer>
    </main>
  );
}