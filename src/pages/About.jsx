import React from 'react';
import Education from '../component/About/Education';

const experience = [
    {
        role: 'Full-Stack Developer', company: 'FairWin Global Private Limited', dates: 'Aug 2024 – Oct 2026',
        points: ['Built and maintained web application features with React.js, Node.js, Express.js, and MongoDB.', 'Developed responsive interfaces, backend APIs, and admin functionality; supported debugging and ongoing improvements.'],
    },
    {
        role: 'Full-Stack Developer', company: 'Aurasoft Digitech Pvt. Ltd.', dates: 'Feb 2023 – Apr 2024',
        points: ['Contributed to MERN stack applications across frontend interfaces, backend services, and database-backed features.', 'Collaborated with developers, designers, and stakeholders; supported testing and issue resolution.'],
    },
    {
        role: 'MERN Stack Developer Intern', company: 'Dollop Infotech Pvt. Ltd.', dates: 'Jun 2022 – Jan 2023',
        points: ['Worked on frontend interfaces, backend APIs, database schemas, and debugging using the MERN stack.'],
    },
];

const About = () => (
    <main className="bg-black flex justify-center flex-col items-center px-5 py-24">
        <section className="w-full max-w-[1120px]">
            <p className="text-yellow-500 font-semibold tracking-widest mb-3">ABOUT ME</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Full-Stack Developer</h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-[950px]">
                I’m Deepesh Kumar Ahirwar, a Full-Stack Developer with over three years of professional experience. I’ve worked at Aurasoft Digitech and FairWin Global Private Limited, building and maintaining web applications with React.js, Redux, Node.js, Express.js, and MongoDB. My work spans responsive interfaces, backend APIs, admin panels, and PayPal payment integration. I also have hands-on experience with Hostinger VPS, AWS, Google Cloud, and CI/CD pipelines.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 text-gray-300">
                <p><span className="text-yellow-400 font-semibold">Location</span><br />Indore, Madhya Pradesh</p>
                <p><span className="text-yellow-400 font-semibold">Email</span><br /><a className="hover:text-yellow-300" href="mailto:deepeshkhurai@gmail.com">deepeshkhurai@gmail.com</a></p>
                <p><span className="text-yellow-400 font-semibold">Phone</span><br /><a className="hover:text-yellow-300" href="tel:+917582873793">+91 75828 73793</a></p>
                <p><span className="text-yellow-400 font-semibold">Profiles</span><br /><a className="hover:text-yellow-300" href="https://www.linkedin.com/in/deepesh-kumar-89ba2a250/" target="_blank" rel="noreferrer">LinkedIn</a> · <a className="hover:text-yellow-300" href="https://github.com/Deepesh5830" target="_blank" rel="noreferrer">GitHub</a></p>
            </div>
            <a href="/CV-Deepesh.pdf" download className="inline-flex mt-7 rounded-full py-3 px-6 bg-yellow-300 text-black font-semibold hover:bg-yellow-200">Download CV</a>
        </section>

        <section className="w-full max-w-[1120px] mt-16">
            <p className="text-yellow-500 font-semibold tracking-widest mb-3">CAREER HISTORY</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">Experience</h2>
            <div className="grid md:grid-cols-2 gap-5">
                {experience.map((item) => (
                    <article key={item.company} className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
                        <p className="text-yellow-400 text-sm font-semibold">{item.dates}</p>
                        <h3 className="text-xl text-white font-bold mt-2">{item.role}</h3>
                        <p className="text-gray-300 mb-4">{item.company}</p>
                        <ul className="text-gray-400 space-y-2 list-disc pl-5">
                            {item.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>

        <section className="w-full max-w-[1120px] mt-12">
            <p className="text-yellow-500 font-semibold tracking-widest mb-3">EDUCATION</p>
            <Education />
        </section>
    </main>
);

export default About;
