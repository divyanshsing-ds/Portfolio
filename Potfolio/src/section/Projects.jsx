import React, { useState } from 'react';
import { myProjects } from '../constants/index.mjs';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Projects = () => {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
    const currentProject = myProjects[selectedProjectIndex];

    const handleNavigation = (direction) => {
        const totalProjects = myProjects.length;
        setSelectedProjectIndex((prevIndex) => {
            if (direction === 'previous') {
                return prevIndex === 0 ? totalProjects - 1 : prevIndex - 1;
            } else {
                return prevIndex === totalProjects - 1 ? 0 : prevIndex + 1;
            }
        });
    };

    useGSAP(() => {
        gsap.fromTo('.project-content', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 });
        gsap.fromTo('.project-image', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.8 });
    }, [selectedProjectIndex]);

    return (
        <section className="c-space my-32" id="work">
            <div className="flex flex-col gap-4 mb-16">
                <p className="text-accent font-semibold tracking-widest uppercase text-sm">Portfolio</p>
                <div className="flex justify-between items-end flex-wrap gap-4">
                    <h2 className="head-text">Selected Projects</h2>
                    <p className="text-white/40 max-w-sm text-sm">A collection of my most challenging and rewarding work in software development.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 w-full">
                <div className="flex flex-col gap-8 relative p-8 glass-container overflow-hidden group">
                    <div className="absolute top-0 right-0 pointer-events-none">
                        <img src={currentProject.spotlight} alt="spotlight" className="w-full h-96 object-cover rounded-xl opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
                    </div>

                    <div className="project-content p-4 bg-white/5 border border-white/10 w-fit rounded-2xl shadow-premium" style={currentProject.logoStyle}>
                        <img className="w-12 h-12 shadow-sm" src={currentProject.logo} alt="logo" />
                    </div>

                    <div className="project-content flex flex-col gap-4 my-4">
                        <h3 className="text-white text-4xl font-bold tracking-tight">{currentProject.title}</h3>
                        <p className="text-white/70 text-lg leading-relaxed">{currentProject.desc}</p>
                        <p className="text-white/40 text-base">{currentProject.subdesc}</p>
                    </div>

                    <div className="project-content flex items-center justify-between flex-wrap gap-6 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-3">
                            {currentProject.tags.map((tag, index) => (
                                <div key={index} title={tag.name} className="tech-logo group/icon">
                                    {tag.path ? (
                                        <img src={tag.path} alt={tag.name} className="w-6 h-6 object-contain grayscale group-hover/icon:grayscale-0 transition-all" />
                                    ) : (
                                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                                            <span className="text-[8px] text-white font-medium">{tag.name.substring(0, 2)}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <a
                            className="btn py-3 px-6 text-sm"
                            href={currentProject.href}
                            target="_blank"
                            rel="noreferrer">
                            View Live Project
                            <img src="/assets/arrow-up.png" alt="arrow" className="w-3 h-3 invert ml-2" />
                        </a>
                    </div>

                    <div className="flex items-center justify-between mt-8">
                        <div className="flex gap-4">
                            <button className="arrow-btn" onClick={() => handleNavigation('previous')}>
                                <img src="/assets/left-arrow.png" alt="left arrow" className="w-4 h-4 invert opacity-50 hover:opacity-100" />
                            </button>

                            <button className="arrow-btn" onClick={() => handleNavigation('next')}>
                                <img src="/assets/right-arrow.png" alt="right arrow" className="w-4 h-4 invert opacity-50 hover:opacity-100" />
                            </button>
                        </div>
                        
                        <div className="flex items-center gap-8 border-l border-white/10 pl-8">
                            {myProjects.map((project, index) => (
                                <div 
                                    key={index}
                                    onClick={() => setSelectedProjectIndex(index)}
                                    className="cursor-pointer group flex flex-col items-center"
                                >
                                    <p className={`text-sm md:text-lg font-black uppercase tracking-tighter transition-all duration-300 ${selectedProjectIndex === index ? 'text-white scale-110' : 'text-white/30 group-hover:text-white/60'}`}>
                                        {project.title.includes('FoodMenia') ? 'FoodMenia' : project.title.includes('LMS') ? 'LMS' : 'Neura Click'}
                                    </p>
                                    <div className={`h-1 mt-1 rounded-full transition-all duration-500 ${selectedProjectIndex === index ? 'w-full bg-white opacity-100' : 'w-0 bg-white/20 opacity-0'}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="glass-container h-[500px] lg:h-full group overflow-hidden relative border-none">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                    <img
                        src={currentProject.spotlight}
                        alt="project visual"
                        className="project-image w-full h-full object-cover rounded-3xl scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-40 group-hover:opacity-100"
                    />
                    <div className="absolute bottom-10 left-10 z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <p className="text-white font-bold text-2xl tracking-tight">{currentProject.title}</p>
                        <p className="text-white/50 text-sm">Visual Identity & Architecture</p>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default Projects;
