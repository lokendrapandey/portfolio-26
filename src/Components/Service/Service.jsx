import React from "react";
import "./service.css";
const services = [
  {
    id: 1,
    title: "WordPress Development",
    desc: "Custom, SEO-friendly and high-performance WordPress websites.",
    icon: "🌐",
  },
  {
    id: 2,
    title: "Shopify Development",
    desc: "Scalable and conversion-focused Shopify stores.",
    icon: "🛒",
  },
  {
    id: 3,
    title: "WooCommerce",
    desc: "Powerful eCommerce solutions using WooCommerce.",
    icon: "💳",
  },
  {
    id: 4,
    title: "React.js Development",
    desc: "Modern, fast and responsive frontend applications.",
    icon: "⚛️",
  },
  // {
  //   id: 5,
  //   title: "Node.js Backend",
  //   desc: "Secure and scalable backend APIs using Node.js.",
  //   icon: "🧩",
  // },
  // {
  //   id: 6,
  //   title: "MongoDB",
  //   desc: "Flexible NoSQL database design and integration.",
  //   icon: "🍃",
  // },
  // {
  //   id: 7,
  //   title: "PostgreSQL",
  //   desc: "Reliable and high-performance relational databases.",
  //   icon: "🐘",
  // },
  {
    id: 8,
    title: "Search Engine Optimization",
    desc: "On-page SEO, performance optimization, and search visibility improvement.",
    icon: "🔍",
  },
  {
    id: 9,
    title: "Figma UI/UX Design",
    desc: "User-centered UI/UX design with modern Figma workflows.",
    icon: "🎨",
  },
];


const Services = () => {
  return (
    <section className="bg-black py-20 service-secct">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14" id="service">
          <h2 className="text-4xl font-bold text-white mb-4">
            My Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I provide end-to-end web development services focused on performance,
            scalability, and real business impact.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-[#000000] border border-gray-800 rounded-2xl p-8 
                         text-center transition-all duration-300
                         hover:border-[#9685fe] hover:-translate-y-2"
                >
              {/* Icon */}
              <div className="text-5xl mb-5 transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
