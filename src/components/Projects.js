import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "My CV app",
      description: "A fully responsive CV application built with React and Node.js",
      technologies: ["React", "Node.js"],
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      title: "Wings cafe inventory system",
      description: "A system for managing inventory and orders in a cafe",
      technologies: ["React", "Firebase", "Material UI"],
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "LUCT Reporting System Website",
      description: "A web application for generating and managing reports for LUCT",
      technologies: ["JavaScript", "API Integration", "CSS3"],
      image: "/api/placeholder/300/200"
    }
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">My Projects</h2>
        <div className="row g-4">
          {projects.map(project => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <img 
                  src={project.image} 
                  className="card-img-top" 
                  alt={project.title}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text flex-grow-1">{project.description}</p>
                  <div className="mt-auto">
                    <div className="mb-3">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="badge bg-secondary me-1">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;