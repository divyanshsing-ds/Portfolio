import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';
import { myProjects } from '../constants/index.mjs';
import CanvasLoader from '../components/CanvasLoader';

const Projects = () => {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
    const currentProject = myProjects[selectedProjectIndex];

    const handleNavigation = (direction) => {
        setSelectedProjectIndex((prevIndex) => {
            if (direction === 'previous') {
                return prevIndex === 0 ? myProjects.length - 1 : prevIndex - 1;
            } else {
                return prevIndex === myProjects.length - 1 ? 0 : prevIndex + 1;
            }
        });
    };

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

                    <div className="p-4 bg-white/5 border border-white/10 w-fit rounded-2xl shadow-premium" style={currentProject.logoStyle}>
                        <img className="w-12 h-12 shadow-sm" src={currentProject.logo} alt="logo" />
                    </div>

                    <div className="flex flex-col gap-4 my-4">
                        <h3 className="text-white text-4xl font-bold tracking-tight">{currentProject.title}</h3>
                        <p className="text-white/70 text-lg leading-relaxed">{currentProject.desc}</p>
                        <p className="text-white/40 text-base">{currentProject.subdesc}</p>
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-6 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-3">
                            {currentProject.tags.map((tag, index) => (
                                <div key={index} title={tag.name} className="tech-logo group/icon">
                                    {tag.path ? (
                                        <img src={tag.path} alt={tag.name} className="w-6 h-6 object-contain grayscale group-hover/icon:grayscale-0 transition-all" />
                                    ) : (
                                        <span className="text-[10px] text-white/50">{tag.name}</span>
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
                            <img src="/assets/arrow-up.png" alt="arrow" className="w-3 h-3 invert" />
                        </a>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button className="arrow-btn" onClick={() => handleNavigation('previous')}>
                            <img src="/assets/left-arrow.png" alt="left arrow" className="w-4 h-4 invert opacity-50 hover:opacity-100" />
                        </button>

                        <button className="arrow-btn" onClick={() => handleNavigation('next')}>
                            <img src="/assets/right-arrow.png" alt="right arrow" className="w-4 h-4 invert opacity-50 hover:opacity-100" />
                        </button>
                    </div>
                </div>

                <div className="glass-container h-[500px] lg:h-full group overflow-hidden relative border-none">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                    <img
                        src={currentProject.spotlight}
                        alt="project visual"
                        className="w-full h-full object-cover rounded-3xl scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-40 group-hover:opacity-100"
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
