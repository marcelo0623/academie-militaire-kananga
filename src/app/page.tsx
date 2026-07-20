import Hero from "@/components/shared/Hero";
import About from "@/components/shared/About";
import Formations from "@/components/shared/Formations";
import Admissions from "@/components/shared/Admissions";
import News from "@/components/shared/News";
import Contact from "@/components/shared/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <About />
      <Formations />
      <Admissions />
      <News />
      <Contact />
    </main>
  );
}