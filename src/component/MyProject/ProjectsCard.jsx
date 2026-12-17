import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GiCoffeeCup } from 'react-icons/gi';
import projectData from './Project.json';

const ProjectsCard = () => {
    const navigate = useNavigate();
    return (
        <div className="max-w-[1120px] w-full container mx-auto py-10 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projectData.map((project) => (
                    <button key={project.id} type="button" className="projects text-left" onClick={() => navigate(`/projectDetails/${project.id}`)}>
                        <article className="project shadow-lg rounded-xl overflow-hidden border border-white/10 bg-white/[0.04] h-full transition-transform hover:-translate-y-1">
                            <div className="h-64 bg-gradient-to-br from-yellow-500/25 via-zinc-900 to-black overflow-hidden flex items-center justify-center">
                                {project.image?.[0] ? (
                                    <img className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" src={project.image[0]} alt={`${project.projectName} preview`} loading="lazy" />
                                ) : (
                                    <div className="flex flex-col items-center gap-3 text-yellow-300"><GiCoffeeCup size={58} /><span className="text-sm text-gray-300">Project preview</span></div>
                                )}
                            </div>
                            <div className="p-5">
                                <h2 className="text-xl font-bold text-white">{project.projectName}</h2>
                                <p className="text-yellow-300 text-sm mt-2">{project.role}</p>
                                <p className="text-gray-400 mt-3 line-clamp-3">{project.description}</p>
                            </div>
                        </article>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProjectsCard;
