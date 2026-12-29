import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Footer from "@/components/Footer";
import CRTOverlay from "@/components/CRTOverlay";
import Effects from "@/components/Effects";
import HighScores from "@/components/HighScores";

export default function Home() {
  return (
    <main className="min-h-screen">
      <CRTOverlay />
      <Effects />
      <Navbar />
      <Hero />
      <HighScores />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Certificates />
      <Footer />
    </main>
  );
}
