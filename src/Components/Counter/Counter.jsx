import { useEffect, useRef, useState } from "react";
import './counter.css';

const CounterBox = ({ end, label, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1500;
    const step = end / (duration / 20);

    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(current));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <div className="counter-box">
      <h2>{count}+</h2>
      <p>{label}</p>
    </div>
  );
};

const Counter = () => {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect(); 
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="counter-section">

      {/* COUNTER GRID */}
      <div className="counter-grid">
        <CounterBox end={20} label="Projects Completed" start={startCount} />
        <CounterBox end={20} label="Happy Clients" start={startCount} />
        <CounterBox end={1} label="Years Experience" start={startCount} />
      </div>

      {/* HERO DESCRIPTION */}
      <p className="hero-description-second">
        I have built and managed multiple 
        <span> dropshipping websites</span>, including 
        <span> product-based eCommerce platforms</span>, 
        <span> information websites</span> using 
        <span> WordPress</span>, 
        <span> WooCommerce</span>, and 
        <span> Shopify</span>.
        I also handle 
        <span> ongoing projects</span> with a strong focus on product optimization, store performance, order flow automation, and regular maintenance to support business growth.
      </p>

      {/* PROJECT HIGHLIGHT */}
      <section id="project-highlight">
        <div className="project-highlight-grid">

          {/* IMAGE */}
          <div className="p-img-container">
            <img className="p-img" src="/vijay and rashmika.webp" alt="CricMax Connect Times Square Launch" />
            <img className="p-img" src="/circmax-connect -vijay-reshmika.webp" alt="CricMax Connect Times Square Launch" />
          </div>

          {/* CONTENT */}
          <div className="project-content">
            <h2>
              CricMax <span>Connect</span> <span id="cnect-title">Project Highlight</span>
            </h2>
            <p>
              CricMax Connect is a cricket-focused digital platform launched at
              Times Square, New Jersey, USA on 15th August. The platform was
              inaugurated by Indian actors Vijay Deverakonda and Rashmika Mandanna,
              connecting cricket players and fans globally.
            </p>

            <p><strong>Launch Date:</strong> 15 August</p>
            <p><strong>Inaugurated By:</strong> Vijay Deverakonda & Rashmika Mandanna</p>
            <p><strong>Location:</strong> Times Square, New Jersey, USA</p>

            <a href="https://cricmaxconnect.com/" target="_blank" rel="noopener noreferrer">
              Visit Website
            </a>
          </div>

        </div>
      </section>

    </section>
  );
};

export default Counter;
