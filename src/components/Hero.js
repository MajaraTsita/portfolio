import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero-section bg-primary text-white">
      <div className="container vh-100 d-flex align-items-center">
        <div className="hero-content">
          <h1 className="display-4 fw-bold">MAJARA TS'ITA</h1>
          <p className="lead mb-4">
            I am IT Student at Limkokwing University of Creative Technology,
            passionate about web development applications.
          </p>
          <button className="btn btn-light btn-lg">My Work</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;