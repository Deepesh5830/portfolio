import React from 'react';
import MySkills from '../component/MySkills/MySkills';

const MySkill = () => (
    <main className="py-24 px-5 bg-black flex justify-center flex-col items-center gap-6">
        <p className="text-yellow-500 font-semibold tracking-widest">TECHNICAL TOOLKIT</p>
        <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">Skills & Technologies</h1>
        <p className="text-gray-400 max-w-[900px] text-center leading-relaxed">Technologies and tools I use to build full-stack applications, connect services, and deploy web projects.</p>
        <MySkills />
    </main>
);

export default MySkill;
