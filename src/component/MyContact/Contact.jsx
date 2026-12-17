import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const contacts = [
    { title: 'Location', value: 'Indore, Madhya Pradesh', icon: <FaMapMarkerAlt /> },
    { title: 'Phone', value: '+91 75828 73793', href: 'tel:+917582873793', icon: <FaPhone /> },
    { title: 'Email', value: 'deepeshkhurai@gmail.com', href: 'mailto:deepeshkhurai@gmail.com', icon: <FaEnvelope /> },
];

const Contact = () => (
    <section className="max-w-[1120px] w-full mt-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {contacts.map((item) => (
                <article className="contact-card p-6" key={item.title}>
                    <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-teal-300/10 text-yellow-400 text-lg">{item.icon}</span>
                    <h2 className="text-white font-bold mt-4">{item.title}</h2>
                    {item.href ? <a href={item.href} className="text-gray-400 hover:text-yellow-300 break-words">{item.value}</a> : <p className="text-gray-400">{item.value}</p>}
                </article>
            ))}
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-300/10 via-white/[0.03] to-transparent p-7 sm:p-9 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
            <div><p className="section-kicker">READY WHEN YOU ARE</p><h2 className="text-2xl font-bold text-white mt-2">Let’s build something useful.</h2></div>
            <a href="mailto:deepeshkhurai@gmail.com?subject=Project%20Enquiry" className="rounded-full bg-yellow-300 px-6 py-3 font-bold text-black hover:bg-yellow-200">Send an email <span aria-hidden="true">↗</span></a>
        </div>
    </section>
);

export default Contact;
