import React from "react";

export default function App() {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* NAVBAR */}
      <header className="bg-white/70 backdrop-blur-md shadow-sm fixed top-0 left-0 w-full z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-blue-700 tracking-wide drop-shadow-sm">
            BISAG-N
          </h1>

          <nav className="hidden md:flex space-x-8 text-gray-700 font-semibold">
            <a href="#" className="hover:text-blue-600 transition">
              Home
            </a>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
            Transforming India Through Space, Geospatial & ICT Innovations
          </h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Bhaskaracharya National Institute for Space Applications &
            Geo-informatics (BISAG-N), under MeitY, delivers next-generation
            solutions empowering governance, analytics, satellite communication
            & national development.
          </p>

          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <button className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:shadow-xl hover:scale-105 transition">
              Explore Projects
            </button>
            <button className="px-6 py-3 bg-blue-800 text-white font-semibold rounded-lg shadow hover:shadow-xl hover:scale-105 transition">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="bg-white py-10 shadow-inner border-b border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 text-center gap-6">
          <div>
            <p className="text-3xl font-bold text-blue-700">25+</p>
            <p className="text-sm">Years of Innovation</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-700">200+</p>
            <p className="text-sm">National Projects</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-700">30M+</p>
            <p className="text-sm">People Impacted</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-700">1000+</p>
            <p className="text-sm">Satellite Sessions</p>
          </div>
        </div>
      </section>

      {/* QUICK INFO CARDS */}
      <section id="projects" className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Geo-Spatial Solutions",
              desc: "Advanced GIS, mapping & spatial analytics to support national planning.",
            },
            {
              title: "Satellite Communication",
              desc: "India-wide satellite communication & remote education broadcast services.",
            },
            {
              title: "Software Development",
              desc: "Large-scale ICT & e-governance solutions for public welfare.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition cursor-pointer border border-gray-100"
            >
              <h3 className="font-bold text-lg text-blue-700 mb-2">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-20 bg-gradient-to-br from-white to-blue-50 px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
              About BISAG-N
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              BISAG-N is a national-level institute focused on delivering
              cutting-edge services in the fields of Geo-Informatics, Satellite
              Communication, and Software solutions to improve governance and
              public service delivery.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to leverage space technology and digital innovation
              to enable evidence-based decisions, expand communication access,
              and support national development across India.
            </p>
          </div>

          <div className="h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1581090464671-7d9c4cae9c24?auto=format&fit=crop&w=1100&q=60"
              alt="Geo Spatial"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-16 px-6 bg-gray-900 text-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="max-w-2xl mx-auto opacity-90 mb-6">
            Have questions or want to collaborate? Reach out to BISAG-N for
            project partnerships, technical support, or service inquiries.
          </p>

          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg">
            Contact BISAG-N
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400 py-8 mt-10 text-center text-sm">
        © {new Date().getFullYear()} BISAG-N | Ministry of Electronics & IT,
        Government of India
      </footer>
    </div>
  );
}
