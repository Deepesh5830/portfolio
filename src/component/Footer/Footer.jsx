import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="site-footer">
        <div className="footer-inner">
            <div className="footer-intro">
                <span className="section-kicker">LET’S BUILD SOMETHING</span>
                <h2>Have a project in mind?</h2>
                <p>Reach out to discuss your next web application or collaboration.</p>
                <a className="footer-email" href="mailto:deepeshkhurai@gmail.com">deepeshkhurai@gmail.com <span>↗</span></a>
            </div>
            <div className="footer-links">
                <h3>Explore</h3><Link to="/about">About</Link><Link to="/my_skill">Skills</Link><Link to="/my_project">Projects</Link><Link to="/my_contact">Contact</Link>
            </div>
            <div className="footer-links">
                <h3>Connect</h3>
                <a href="https://www.linkedin.com/in/deepesh-kumar-89ba2a250/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
                <a href="https://github.com/Deepesh5830" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
                <span>Indore, Madhya Pradesh</span>
            </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Deepesh Kumar Ahirwar</span><span>Full-Stack Developer · 3+ years experience</span></div>
    </footer>
);

export default Footer;
