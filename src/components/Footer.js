import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; {currentYear} MAJARA TS'ITA."Designing with purpose, developing with passion"</p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="social-links">
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;