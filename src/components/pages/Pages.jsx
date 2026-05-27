import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import NotFind from "./NotFind";
import NavBar from "../NavBar";
import PropertyList from "./PropertyList";
import ServiceDetails from "../ServiceDetails";
import ContactUs from "../ContactUs";
import AboutUs from "../AboutUs";

export default function Pages() {
  return (
    <>
      <NavBar />
      <Routes>
        {/* main Page */}
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        {/* Other Pages */}
        <Route path="/Cards" element={<PropertyList />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/services" element={<ServiceDetails />} />
        {/* Error 404 */}
        <Route path="*" element={<NotFind />} />
      </Routes>
    </>
  );
}
