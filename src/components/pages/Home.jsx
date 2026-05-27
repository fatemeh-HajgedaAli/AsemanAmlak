import React from "react";
import HeroSection from "../HeroSection";
import TasksPart from "../TasksPart";
import Noman from "./Noman";
import HomeCards from "../HomeCards";
import AboutUs from "../AboutUs";
import ContactUs from "../ContactUs";
import Footer from "../Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TasksPart />
      {/* <Noman /> */}
      <AboutUs />
      <HomeCards />
      <ContactUs />
      <Footer />
    </>
  );
}
