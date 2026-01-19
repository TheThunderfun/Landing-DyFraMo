import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/background";

export default function App() {
  return (
    <div className="relative bg-black text-white">

      {/* Fondo animado */}
      <AnimatedBackground />

      {/* Contenido */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <Services />
          <About />
          <Contact />
        </main>

        <Footer />
      </div>

    </div>
  );
}


//export default App;
