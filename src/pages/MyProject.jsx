import React from 'react';
import ProjectsCard from '../component/MyProject/ProjectsCard';

const MyProject = () => (
    <main className="py-24 px-5 bg-black flex justify-center flex-col items-center gap-5">
        <p className="text-yellow-500 font-semibold tracking-widest">SELECTED WORK</p>
        <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">Projects</h1>
        <p className="text-gray-400 max-w-[900px] text-center leading-relaxed">A selection of web applications I’ve contributed to across e-commerce, booking, events, OTT, hospitality, and real-time messaging. Open a project to see my role and contribution.</p>
        <ProjectsCard />
    </main>
);

export default MyProject;
