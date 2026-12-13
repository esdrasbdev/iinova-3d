import { MotionConfig } from "motion/react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Catalog from "./components/Catalog";
import CustomOrders from "./components/CustomOrders";
import InstagramGallery from "./components/InstagramGallery";
import Differentials from "./components/Differentials";
import QuoteCta from "./components/QuoteCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Catalog />
        <CustomOrders />
        <InstagramGallery />
        <Differentials />
        <QuoteCta />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
