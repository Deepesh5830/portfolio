import React from 'react';
import MySkills from '../component/MySkills/MySkills';

const MySkill = () => (
    <main className="py-28 px-5 bg-black flex justify-center flex-col items-center gap-6">
        <p className="section-kicker">TECHNICAL TOOLKIT</p>
        <h1 className="page-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">Skills & Technologies</h1>
        <p className="page-lead max-w-[900px] text-center">Technologies and tools I use to build full-stack applications, connect services, and deploy web projects.</p>
        <MySkills />
    </main>
);

export default MySkill;
