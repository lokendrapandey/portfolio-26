import { useState } from "react";
import './header.css'
const Header = () => {
  const [active, setActive] = useState("Home");

  const menu = [
    { name: "Home", id: "home" },
    { name: "Project", id: "project" },
    { name: "Service", id: "service" },
  ];

  const handleScroll = (item) => {
    setActive(item.name);
    document.getElementById(item.id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="tp-hdr flex justify-center py-10" >
      <div className="tp-hdr-inr flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md px-3 py-2 border border-white/10 shadow-lg">

        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => handleScroll(item)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${
                active === item.name
                  ? "bg-[#6d6aff]/20 text-[#6d6aff]"
                  : "text-gray-300"
              }
              hover:text-white hover:shadow-[0_0_15px_#6d6aff]
            `}
          >
            {item.name}
          </button>
        ))}

      </div>
    </div>
  );
};

export default Header;
