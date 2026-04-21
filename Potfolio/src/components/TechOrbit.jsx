import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const TechOrbit = () => {
    const orbitRef = useRef(null);

    const techLogos = [
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
        '/assets/react.svg',
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    ];

    useEffect(() => {
        const icons = orbitRef.current.querySelectorAll('.orbit-icon');
        const count = techLogos.length;
        const radius = 150;

        icons.forEach((icon, i) => {
            const angle = (i / count) * (Math.PI * 2);
            
            // Initial positioning
            gsap.set(icon, {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
            });

            // Master rotation animation
            gsap.to(icon, {
                duration: 20,
                repeat: -1,
                ease: 'none',
                modifiers: {
                    x: (x) => {
                        const time = Date.now() / 2000;
                        const currentAngle = angle + time;
                        return Math.cos(currentAngle) * radius;
                    },
                    y: (y) => {
                        const time = Date.now() / 2000;
                        const currentAngle = angle + time;
                        return Math.sin(currentAngle) * radius;
                    }
                }
            });

            // individual icon rotation to keep them upright
            gsap.to(icon, {
                rotation: '+=360',
                duration: 10,
                repeat: -1,
                ease: 'none'
            });
        });
    }, []);

    return (
        <div ref={orbitRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] pointer-events-none z-0 sm:block hidden">
            {techLogos.map((logo, i) => (
                <div 
                    key={i} 
                    className="orbit-icon absolute w-10 h-10 bg-white/5 backdrop-blur-md rounded-xl p-2 border border-white/10 shadow-glow"
                    style={{ filter: logo.includes('express') ? 'invert(1)' : 'none' }}
                >
                    <img src={logo} alt="tech" className="w-full h-full object-contain" />
                </div>
            ))}
            {/* Pulsing center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 blur-[60px] rounded-full animate-pulse" />
        </div>
    );
};

export default TechOrbit;
