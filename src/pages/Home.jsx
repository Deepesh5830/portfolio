import React from 'react';
import { Link } from 'react-router-dom';
import IntroductionVideo from '../component/Home/IntroductionVideo';
import portrait from '../assets/img/deepesh-image-update.jpg';

const highlights = [
    { value: '3+', label: 'Years of experience' },
    { value: 'MERN', label: 'Full-stack toolkit' },
    { value: 'Cloud', label: 'Hosting & CI/CD' },
];
const specialties = ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'AWS', 'Google Cloud', 'CI/CD'];

const Home = () => (
    <main className="bg-black flex justify-center flex-col items-center px-5">
        <section className="hero w-full max-w-[1120px] min-h-[65vh]">
            <div className="w-full max-w-[700px] flex flex-col justify-center gap-5 relative z-[2]">
                <span className="hero-status">Full-stack development · Indore, India</span>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
                    Deepesh Kumar <span className="text-yellow-400">Ahirwar</span>
                </h1>
                <p className="font-semibold text-lg sm:text-xl text-yellow-400">Full-Stack Developer <span className="text-gray-500">/</span> 3+ Years Experience</p>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-[650px]">
                    I build responsive, reliable web applications across the frontend, backend, and admin experience. My work spans e-commerce, booking, and business applications, with hands-on cloud hosting and CI/CD experience.
                </p>
                <div className="flex flex-wrap gap-3 mt-1">
                    <a href="mailto:deepeshkhurai@gmail.com" className="rounded-full py-3 px-6 bg-yellow-300 text-black font-semibold hover:bg-yellow-200">Let’s Talk <span aria-hidden="true">↗</span></a>
                    <Link to="/my_project" className="rounded-full py-3 px-6 border border-yellow-300 text-yellow-300 font-semibold hover:bg-yellow-300 hover:text-black">Explore Projects</Link>
                    <a href="/CV-Deepesh.pdf" download className="rounded-full py-3 px-5 border border-white/20 text-gray-200 font-semibold hover:border-white/50">Download CV</a>
                </div>
                <div className="flex flex-wrap gap-2 mt-3 max-w-[620px]">
                    {specialties.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300">{item}</span>)}
                </div>
            </div>
            <div className="hero-visual hidden md:block">
                <div className="hero-photo-frame">
                    <img src={portrait} alt="Deepesh Kumar Ahirwar" />
                </div>
                <div className="hero-focus-badge">
                    <span>FOCUS</span><strong>MERN · Cloud · CI/CD</strong>
                </div>
            </div>
        </section>
        <div className="hero-metrics mb-16">
            {highlights.map((item) => <div className="hero-metric" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
        </div>
        <section className="w-full max-w-[1120px] pb-12">
            <div className="grid md:grid-cols-[1.1fr_2fr] gap-6 items-stretch">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-teal-400/10 to-white/[0.02] p-7 sm:p-9">
                    <p className="section-kicker">WHAT I DO</p><h2 className="text-3xl font-bold text-white mt-3">From first screen to production.</h2>
                    <p className="text-gray-400 leading-relaxed mt-4">I connect clean user experiences with dependable APIs and deployment workflows.</p>
                    <Link className="inline-flex mt-5 text-yellow-300 font-semibold" to="/about">More about me <span className="ml-2">→</span></Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    {[['01', 'Frontend', 'Responsive React interfaces and clear user flows.'], ['02', 'Backend', 'Node.js APIs, integrations, and admin tools.'], ['03', 'Commerce', 'Guest checkout and PayPal payment integration.'], ['04', 'Deployment', 'VPS, cloud hosting, and CI/CD pipelines.']].map(([n, title, description]) => (
                        <article key={n} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 hover:border-teal-200/30 transition-colors">
                            <span className="text-xs text-yellow-400 font-bold">{n}</span><h3 className="text-lg font-bold text-white mt-3">{title}</h3><p className="text-sm text-gray-400 mt-2 leading-relaxed">{description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
        <div className="w-full max-w-[1120px] py-12"><IntroductionVideo /></div>
    </main>
);

export default Home;
