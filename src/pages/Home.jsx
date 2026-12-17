import React from 'react';
import { Link } from 'react-router-dom';
import IntroductionVideo from '../component/Home/IntroductionVideo';

const Home = () => (
    <main className="bg-black flex justify-center flex-col items-center p-5">
        <section className="hero w-full max-w-[1120px] mt-16 min-h-[65vh] items-center">
            <div className="w-full max-w-[700px] flex flex-col justify-center gap-4 relative z-[2]">
                <p className="font-bold text-yellow-500 text-xl sm:text-2xl">HELLO, I’M</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
                    Deepesh <span className="text-yellow-400">Kumar Ahirwar</span>
                </h1>
                <p className="font-semibold text-lg sm:text-xl md:text-2xl text-yellow-400">
                    Full-Stack Developer | 3+ Years of Experience
                </p>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-[650px]">
                    I build responsive web applications with React.js, Redux, Node.js, Express.js, and MongoDB. My experience includes e-commerce, booking, and business applications, along with cloud hosting and CI/CD pipelines.
                </p>
                <div className="flex flex-wrap gap-3 mt-3">
                    <a href="mailto:deepeshkhurai@gmail.com" className="rounded-full py-3 px-6 bg-yellow-300 text-black font-semibold hover:bg-yellow-200">Contact Me</a>
                    <Link to="/my_project" className="rounded-full py-3 px-6 border border-yellow-300 text-yellow-300 font-semibold hover:bg-yellow-300 hover:text-black">View Projects</Link>
                    <a href="/CV-Deepesh.pdf" download className="rounded-full py-3 px-6 border border-white/50 text-white font-semibold hover:bg-white hover:text-black">Download CV</a>
                </div>
            </div>
            <div className="hidden md:block w-full max-w-[420px]">
                <img src="https://res.cloudinary.com/dfckycekq/image/upload/v1731647697/qyfguqbsrelhkluqg5wg.png" alt="Deepesh Kumar Ahirwar" className="w-full h-auto opacity-80" />
            </div>
        </section>
        <div className="mt-10 w-full max-w-[1120px]"><IntroductionVideo /></div>
    </main>
);

export default Home;
