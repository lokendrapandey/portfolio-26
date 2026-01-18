import React from "react";
import "./footer.css"
const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-4 footer-sect">

      {/* MAIN FOOTER */}
      <div className="max-w-6xl mx-auto py-20 text-center">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Software <span className="text-[#9685fe]">Engineer</span>
        </h2>

        {/* DESCRIPTION */}
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          I am a Software Engineer focused on building modern, fast, and scalable
          web applications. I specialize in <span className="text-[#9685fe] font-medium">
          WordPress, Shopify, and Dropshipping websites</span> that
          deliver real business value.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-6 mb-10">

          <a
            href="https://www.instagram.com/lokendra_pandey25/"
            target="_blank"
            className="">
            <img src="/instagramlogo.svg"/>
          </a>

          <a
            href="https://www.linkedin.com/in/lokendra-pandey-237503220/"
            target="_blank"
            className=""
          >
            <img src="/youtube.svg"/>
          </a>

          <a
            href="https://www.linkedin.com/in/lokendra-pandey-237503220/"
            target="_blank"
            className=""
          >
            <img src="/X.svg"/>
          </a>

          <a
            href="https://www.linkedin.com/in/lokendra-pandey-237503220/"
            target="_blank"
            className=""
          >
            <img src="/linkdien.svg"/>
          </a>
          <a
            href="https://github.com/lokendrapandey"
            target="_blank"
            className=""
          >
            <img src="/github.svg"/>
          </a>
        </div>

        {/* CONTACT INFO */}
        <div className="text-lg text-gray-400 space-y-3">
        <p>
            {" "}
            <a href="#" className="hover:text-[#9685fe]">
              Indore Madhya Pradesh
            </a>
          </p>
          <p>
            {" "}
            <a
              href="mailto:lokendrapandey5278@gmail.com"
              className="hover:text-[#9685fe]"
            >
              lokendrapandey5278@gmail.com
            </a>
          </p>

          <p>
            {" "}
            <a href="tel:6261859711" className="hover:text-[#9685fe]">
              +91 62618 59711
            </a>
          </p>
          
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-[#9685fe]/40 py-5">
        <p className="text-center text-sm md:text-base text-gray-500">
          © {new Date().getFullYear()}{" "}
          <span className="text-[#9685fe] font-medium">
            Lokendra Pandey
          </span>
          . All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
