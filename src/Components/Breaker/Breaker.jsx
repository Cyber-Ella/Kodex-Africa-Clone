import React, { useEffect } from "react";
import "./Breaker.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Breaker = () => {
  useEffect(() => {
    AOS.init({ duration: 1000});
  }, []);

  return (
    <div className="content">
      <section className="hero-section">
        <div className="breaker-hero" data-aos="fade-left">
          <p className="subtitle">Breaking the Barrier to Tech</p>
          <h1 className="breaker-title">
            Empowering Through <span className="highlight">Tech Inclusion</span> and{" "}
            <span className="highlight">Accessibility</span>
          </h1>
          <p className="description">
            We are committed to assisting people in overcoming obstacles that can make entering the tech industry challenging. We know that newcomers to tech encounter difficulties, so we put in the effort to simplify things. We provide accessible training, mentorship, and a welcoming community to ensure that anyone can participate, regardless of their financial situation, resources, or connections.
          </p>
        </div>

        <div className="breaker-cards" data-aos="fade-right">
          <div className="card vision">
            <h2>Our Vision</h2>
            <p>
              To be the driving force behind Africa’s tech ecosystem, fostering
              innovation, knowledge sharing, and technological advancement.
            </p>
          </div>

          <div className="card mission">
            <h2>Our Mission</h2>
            <p>
              To harness the power of technology in improving lives and businesses
              across the African continent.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Breaker;