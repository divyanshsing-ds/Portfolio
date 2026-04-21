import { skills } from '../constants/index.mjs';

const Skills = () => {
    return (
        <section className="c-space my-32" id="skills">
            <div className="flex flex-col gap-4 mb-16">
                <p className="text-accent font-semibold tracking-widest uppercase text-sm">Expertise</p>
                <h2 className="head-text">Technical Arsenal</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card flex flex-col items-center justify-center p-8 glass-container hover:border-accent/30 transition-all duration-500 group relative overflow-hidden h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="w-16 h-16 bg-white/5 flex items-center justify-center rounded-2xl border border-white/5 group-hover:border-accent/20 group-hover:scale-110 group-hover:shadow-glow transition-all duration-500 z-10 mb-4">
                            {skill.isEmoji ? (
                                <span className="text-3xl drop-shadow-md">{skill.icon}</span>
                            ) : (
                                <img src={skill.icon} alt={skill.name} className="w-8 h-8 object-contain brightness-125 group-hover:brightness-150 transition-all" />
                            )}
                        </div>

                        <div className="text-center z-10">
                            <p className="text-white font-bold text-sm tracking-tight group-hover:text-accent transition-colors">{skill.name}</p>
                            <p className="text-white/30 text-[10px] uppercase tracking-widest mt-1">{skill.category}</p>
                        </div>

                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-500 group-hover:w-full" />
                    </div>
                ))}
            </div>
        </section>

    );
};

export default Skills;
