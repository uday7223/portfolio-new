import React, { useEffect } from "react";
import AOS from "aos";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Portfolio = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <ThemeProvider>
      <div className="flex flex-col relative bg-background">
        <div
          className="w-full min-h-screen pt-[70px] flex flex-col items-center justify-center dark:bg-hero-bg-dark relative overflow-hidden"
          data-aos="fade-up"
        >
          <Header />
          <Hero />
        </div>

        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Portfolio;
