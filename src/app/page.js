import Navbar from "@/components/Navbar";
import HomeTransition from "@/components/HomeTransition";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Interiors from "@/components/Interiors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative w-full">
        <HomeTransition />
        <Projects/>
        <Services/>
        <Interiors/>
        <Contact/>
        <Footer/>
      </main>
    </>
  );
}