import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { workExperiences } from '../constants/index.mjs';

const Experience = () => {
    const [selectedExp, setSelectedExp] = useState(null);
    const modalRef = useRef(null);
    const overlayRef = useRef(null);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedExp) {
            document.body.style.overflow = 'hidden';
            
            // GSAP Animation for Modal Opening
            const tl = gsap.timeline();
            tl.fromTo(overlayRef.current, 
                { opacity: 0 }, 
                { opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
            tl.fromTo(modalRef.current, 
                { opacity: 0, scale: 0.9, y: 20 }, 
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' },
                '-=0.2'
            );
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [selectedExp]);

    const handleClose = () => {
        const tl = gsap.timeline({
            onComplete: () => setSelectedExp(null)
        });
        tl.to(modalRef.current, { opacity: 0, scale: 0.9, y: 20, duration: 0.3, ease: 'power2.in' });
        tl.to(overlayRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '-=0.1');
    };

    return (
        <section className="c-space my-32" id="experience">
            <div className="flex flex-col gap-4 mb-16">
                <p className="text-accent font-semibold tracking-widest uppercase text-sm">Career Path</p>
                <h2 className="head-text">Work Experience</h2>
            </div>

            <div className="work-container mt-12">
                <div className="grid grid-cols-1 gap-8 relative">
                    <div className="absolute left-[31px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent opacity-20 hidden sm:block" />

                    {workExperiences.map((item, index) => (
                        <div key={index} className="flex gap-8 group cursor-default">
                            <div className="flex flex-col items-center z-10 hidden sm:flex">
                                <div className="w-16 h-16 rounded-2xl bg-black-300 border border-white/10 p-3 shadow-premium group-hover:border-primary/50 transition-all duration-500 overflow-hidden flex items-center justify-center">
                                    <img className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" src={item.icon} alt={item.name} />
                                </div>
                            </div>

                            <div className="flex-1 glass-container p-8 hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[80px] -z-10 group-hover:bg-primary/10 transition-colors" />

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                    <h4 
                                        className="text-2xl font-bold text-white tracking-tight hover:text-primary transition-colors cursor-pointer group/title"
                                        onClick={() => setSelectedExp(item)}
                                    >
                                        {item.name}
                                        <span className="block h-0.5 w-0 bg-primary transition-all duration-300 group-hover/title:w-full mt-1" />
                                    </h4>
                                    <span className="px-4 py-1 rounded-full bg-white/5 border border-white/5 text-accent text-xs font-semibold uppercase tracking-widest h-fit">
                                        {item.duration}
                                    </span>
                                </div>

                                <p className="text-primary/80 font-medium mb-4 flex items-center gap-2">
                                    <span className="h-px w-4 bg-primary/40" />
                                    {item.pos}
                                </p>

                                <p className="text-white/50 text-base leading-relaxed group-hover:text-white/70 transition-colors">
                                    {item.title}
                                </p>

                                <button 
                                    onClick={() => setSelectedExp(item)}
                                    className="mt-6 text-sm font-bold text-primary flex items-center gap-2 hover:gap-3 transition-all group/btn"
                                >
                                    View Detailed Experience 
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detailed View Modal Container */}
            {selectedExp && (
                <div 
                    className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
                >
                    <div 
                        ref={overlayRef}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md opacity-0" 
                        onClick={handleClose}
                    />
                    
                    <div 
                        ref={modalRef}
                        className="relative w-full max-w-3xl glass-container p-8 sm:p-12 overflow-y-auto max-h-[90vh] border-primary/30 opacity-0 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button 
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                            onClick={handleClose}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <p className="text-accent font-semibold tracking-widest uppercase text-xs">{selectedExp.duration}</p>
                                <h3 className="text-3xl sm:text-4xl font-bold text-white">{selectedExp.name}</h3>
                                <p className="text-primary text-xl font-medium">{selectedExp.pos}</p>
                            </div>

                            <div className="h-px w-full bg-gradient-to-r from-primary/50 to-transparent" />

                            <ul className="flex flex-col gap-6 mt-4">
                                {selectedExp.details.map((detail, idx) => (
                                    <li key={idx} className="flex gap-4 text-white/70 text-lg sm:text-xl leading-relaxed group/item">
                                        <div className="mt-2.5 h-2.5 w-2.5 rounded-full bg-primary flex-shrink-0 group-hover/item:scale-125 transition-transform shadow-[0_0_10px_#6366f1]" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </section>

    );
};

export default Experience;
