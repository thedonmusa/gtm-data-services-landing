import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Services from "./components/Services";
import Process from "./components/Process";
import Results from "./components/Results";
import LeadMagnet from "./components/LeadMagnet";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <Process />
      <Results />
      <LeadMagnet />
      <CTA />
      <Footer />
    </main>
  );
}
