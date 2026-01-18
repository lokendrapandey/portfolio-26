import "./hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">

      <h1 className="hero-title text-center">
        Building <span className="text-[#9685fe]">Scalable</span> <br/>& 
        Modern Web Applications
      </h1>

      <h2 className="hero-subtitle text-center">
        Hi, I’m <span>Lokendra Pandey</span>
      </h2>

      {/* <p className="hero-badge text-center">
        MERN Stack & WordPress Developer
      </p> */}

      <p className="hero-description text-center">
 I specialize in building high-performance, speed-optimized, SEO-friendly, and fully responsive web applications using the <span className="text-[#9685fe]">MERN stack</span> and <span className="text-[#9685fe]"> WordPress & Shopify</span>.
My approach focuses on clean architecture, secure development, and scalable, maintainable code.
I deliver fast, user-centric digital solutions that drive performance and solve real business challenges.
      </p>

      {/* <button className="hero-btn">
        Contact Me
      </button> */}
      <div className="hero-image-wrapper">
      <img src="IMG_20240320_150805_1-removebg-preview.png" alt="Lokendra Pandey" className="hero-image" />
</div>
    </section>
  );
};

export default Hero;
