import React from 'react';
import Contact from '../component/MyContact/Contact';

const MyContact = () => (
    <main className="py-28 px-5 bg-black flex justify-center flex-col items-center gap-5">
        <p className="section-kicker">GET IN TOUCH</p>
        <h1 className="page-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">Let’s work together</h1>
        <p className="page-lead text-center">Have a project in mind or want to discuss a role? Send me a message and I’ll get back to you.</p>
        <Contact />
    </main>
);

export default MyContact;
