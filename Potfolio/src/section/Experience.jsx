import { workExperiences } from '../constants/index.mjs';

const Experience = () => {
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
                                    <h4 className="text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">{item.name}</h4>
                                    <span className="px-4 py-1 rounded-full bg-white/5 border border-white/5 text-accent text-xs font-semibold uppercase tracking-widest">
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
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    );
};

export default Experience;
