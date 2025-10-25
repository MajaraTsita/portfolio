import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h2 className="display-5 fw-bold mb-4">About Me</h2>
            <p className="lead">
              I'm a IT student with a passion for web development 
               applications. I enjoy creating user-friendly, responsive 
              websites using modern technologies like React, Bootstrap, and CSS.
            </p>
            <p>
              Currently pursuing my BSc in IT at 
              Limkokwing University, I'm constantly learning and improving my skills 
              in both front-end and back-end development.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="skills-section">
              <h4 className="mb-3">Skills & Technologies</h4>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-primary">React</span>
                <span className="badge bg-primary">JavaScript</span>
                <span className="badge bg-primary">Java</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;