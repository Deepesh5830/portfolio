import React from 'react';
import { FaFlask, FaLaptopCode, FaProjectDiagram, FaShieldAlt, FaShippingFast, FaUsers, FaCloud } from 'react-icons/fa';

const servicesData = [
  { id: 1, title: 'Full-Stack Web Development', text: 'Responsive applications with connected frontend and backend features.', icon: <FaLaptopCode /> },
  { id: 2, title: 'API Development', text: 'REST APIs, integrations, and reliable server-side functionality.', icon: <FaFlask /> },
  { id: 3, title: 'Admin Panels', text: 'Clear tools for managing products, content, and application workflows.', icon: <FaProjectDiagram /> },
  { id: 4, title: 'Cloud & CI/CD', text: 'Application hosting and deployment pipelines for web projects.', icon: <FaCloud /> },
  { id: 5, title: 'Application Maintenance', text: 'Debugging, improvements, and support for existing applications.', icon: <FaShieldAlt /> },
  { id: 6, title: 'Team Collaboration', text: 'Working with product, design, and engineering teams to ship features.', icon: <FaUsers /> },
];

const ServicesCard = () => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1120px] w-full">
    {servicesData.map((service) => (
      <article key={service.id} className="service-card group p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200/40">
        <span className="inline-grid place-items-center w-12 h-12 rounded-xl bg-teal-300/10 text-yellow-400 text-2xl">{service.icon}</span>
        <h2 className="text-lg text-white font-bold mt-5">{service.title}</h2>
        <p className="text-sm text-gray-400 leading-relaxed mt-2">{service.text}</p>
      </article>
    ))}
  </div>
);

export default ServicesCard;
