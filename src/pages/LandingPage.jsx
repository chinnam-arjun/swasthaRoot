import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="bg-[#f8faf7] text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-white/80 border-b border-gray-200 z-50 transition-all duration-300">
  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    {/* Logo */}
    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent tracking-tight cursor-pointer">
      SwasthaRoots
    </h1>

    {/* Desktop Menu */}
    <div className="hidden md:flex items-center space-x-10 font-medium text-gray-700">
      <a href="#about" className="relative group">
        About
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
      </a>

      <a href="#services" className="relative group">
        Services
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
      </a>

      <a href="#research" className="relative group">
        Research
        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
      </a>
    </div>

    {/* Buttons */}
    <div className="space-x-4 flex items-center">
      <Link
        to="/login"
        className="px-5 py-2 rounded-lg border border-green-600 text-green-600 font-medium hover:bg-green-50 hover:shadow-sm transition-all duration-300"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        Sign Up
      </Link>
    </div>
  </div>
</nav>
      {/* ================= HERO ================= */}
      <section className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Reviving Preventive Health for Everyday Life
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              A responsible preventive health platform that blends traditional
              Indian health wisdom with modern medical awareness — focused on
              minor, non-critical symptoms.
            </p>
            <div className="space-x-4">
              <Link
                to="/dashboard"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="bg-green-100 h-80 rounded-2xl flex items-center justify-center text-green-700 font-semibold">
            Health Awareness Illustration
          </div>
        </div>
      </section>

      {/* ================= PROBLEM ================= */}
      <section id="about" className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">The Problem We Identified</h3>
          <p className="text-gray-600">
            Over-dependence on medication for minor health issues has reduced
            preventive health awareness in daily life.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            "Immediate reliance on tablets for minor symptoms",
            "Lack of lifestyle-based preventive healthcare awareness",
            "Long-term risks from overuse of common medicines",
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 bg-green-50 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SOLUTION ================= */}
      <section id="services" className="py-20 px-6 bg-[#f8faf7]">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Our Preventive Approach</h3>
          <p className="text-gray-600">
            We promote responsible awareness for non-critical health conditions
            using traditional insights and modern safety guidelines.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            "Traditional remedies for minor symptoms",
            "Diet and fruit recommendations",
            "Lifestyle discipline (Dinacharya)",
            "Seasonal health practices",
            "Responsible medicine awareness",
            "Clear guidance on when to consult a doctor",
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= RESEARCH BASIS ================= */}
      <section id="research" className="py-20 bg-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Research Basis</h3>
          <p className="text-gray-600 leading-relaxed">
            Traditional Indian medical literature emphasized preventive care,
            balance, and lifestyle-based healing. Classical texts such as
            Charaka Samhita and Sushruta Samhita describe health as a balance
            of body, diet, and discipline — principles that guide our platform.
          </p>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-20 bg-green-50 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">How It Works</h3>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            "Select a minor symptom",
            "Explore structured preventive insights",
            "Follow responsible guidance and consult a doctor when needed",
          ].map((step, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl shadow-md"
            >
              <div className="text-green-600 font-bold text-2xl mb-4">
                {index + 1}
              </div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DISCLAIMER ================= */}
      <section className="py-16 px-6 bg-red-50">
        <div className="max-w-5xl mx-auto text-center">
          <h4 className="text-2xl font-bold text-red-600 mb-4">
            Medical Disclaimer
          </h4>
          <p className="text-gray-700">
            This platform provides educational information for preventive
            health awareness. It does not replace professional medical advice,
            diagnosis, or treatment. If symptoms persist or become severe,
            consult a qualified healthcare provider immediately.
          </p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h5 className="text-lg font-semibold text-white mb-4">
              SwasthaRoots
            </h5>
            <p className="text-sm">
              A preventive health awareness platform promoting responsible
              lifestyle-based healing.
            </p>
          </div>

          <div>
            <h5 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2 text-sm">
              <li>About</li>
              <li>Services</li>
              <li>Research</li>
              <li>Medical Disclaimer</li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-semibold text-white mb-4">
              Contact
            </h5>
            <p className="text-sm">
              For educational inquiries and project collaboration.
            </p>
          </div>
        </div>

        <div className="text-center mt-10 text-sm text-gray-500">
          © {new Date().getFullYear()} SwasthaRoots. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;