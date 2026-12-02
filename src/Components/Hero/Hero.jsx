import React from "react";
import "./Hero.css";
import uday_1 from "../../assets/uday_1.png";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={uday_1} alt="Uday Sawant" className="profile-img" />

      <h1>
        <span>I'm Uday Sawant,</span> Frontend Developer based in India.
      </h1>

      <p>
        I'm a Frontend Developer and M.Sc. Computer Science student from Pune,
        India, focused on building fast, accessible, and visually appealing web
        applications.
      </p>

      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with me
          </AnchorLink>
        </div>

        <a
          href="/Uday_Sawant_Full_Stack_Developer_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-resume"
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;
