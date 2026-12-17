import React, { useState } from 'react';
import { GiCoffeeCup } from 'react-icons/gi';
import { IoClose } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router-dom';
import projectData from './Project.json';

const ProjectDetails = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();
    const project = projectData.find((item) => item.id === Number(id));

    if (!project) return <main className="bg-black px-5 py-32 text-center text-white">Project not found.</main>;

    return (
        <main className="bg-black px-5 pt-28 pb-16 flex justify-center">
            <article className="w-full max-w-[1120px]">
                <button onClick={() => navigate(-1)} className="text-sm text-gray-400 hover:text-yellow-300 mb-8">← Back to projects</button>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-teal-300/10 via-white/[0.035] to-transparent p-6 sm:p-10">
                    <p className="section-kicker">PROJECT OVERVIEW</p>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3">{project.projectName}</h1>
                    <p className="text-yellow-300 font-semibold mt-4">{project.role}</p>
                    <p className="text-gray-300 text-lg leading-relaxed max-w-[900px] mt-5">{project.description}</p>
                    {project.technologies?.length > 0 && <div className="flex flex-wrap gap-2 mt-6">
                        {project.technologies.map((technology) => <span className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-gray-300" key={technology}>{technology}</span>)}
                    </div>}
                </div>
                <section className="mt-10">
                    <div className="flex items-end justify-between gap-4 mb-5"><div><p className="section-kicker">GALLERY</p><h2 className="text-2xl font-bold text-white mt-2">Project visuals</h2></div></div>
                    {project.image?.length ? <div className="grid sm:grid-cols-2 gap-4">
                        {project.image.map((image, index) => <button className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]" key={image} onClick={() => setSelectedImage(image)}>
                            <img src={image} alt={`${project.projectName} screenshot ${index + 1}`} loading="lazy" className="w-full aspect-video object-cover transition-transform duration-300 hover:scale-[1.03]" />
                        </button>)}
                    </div> : <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-amber-300/10 via-white/[0.03] to-transparent p-12 grid place-items-center text-center">
                        <GiCoffeeCup size={56} className="text-yellow-300" /><p className="text-gray-400 mt-4">Project images coming soon</p>
                    </div>}
                </section>
                {selectedImage && <div className="fixed inset-0 z-[70] bg-black/90 p-5 grid place-items-center" onClick={() => setSelectedImage(null)}>
                    <button aria-label="Close image" className="absolute top-6 right-6 rounded-full bg-white/10 p-3 text-white" onClick={() => setSelectedImage(null)}><IoClose size={24} /></button>
                    <img src={selectedImage} alt={`${project.projectName} enlarged`} className="max-w-full max-h-[88vh] rounded-xl object-contain" />
                </div>}
            </article>
        </main>
    );
};

export default ProjectDetails;
