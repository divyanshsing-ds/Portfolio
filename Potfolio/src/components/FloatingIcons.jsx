import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FloatingIcons = () => {
    const containerRef = useRef(null);

    const icons = [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', size: 40, top: '15%', left: '10%', delay: 0 },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', size: 35, top: '25%', left: '85%', delay: 1, filter: 'invert(1)' },
        { src: '/assets/react.svg', size: 50, top: '65%', left: '5%', delay: 2 },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', size: 45, top: '80%', left: '80%', delay: 1.5 },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', size: 30, top: '10%', left: '70%', delay: 0.5 },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', size: 35, top: '75%', left: '20%', delay: 2.5 },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', size: 30, top: '40%', left: '92%', delay: 3 },
    ];

    useEffect(() => {
        const elements = containerRef.current.querySelectorAll('.floating-icon');
        
        elements.forEach((el, index) => {
            gsap.to(el, {
                y: 'random(-20, 20)',
                x: 'random(-20, 20)',
                rotation: 'random(-15, 15)',
                duration: 'random(3, 5)',
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: icons[index].delay
            });

            // Subtle parallax on mouse move
            const onMouseMove = (e) => {
                const { clientX, clientY } = e;
                const xPos = (clientX / window.innerWidth - 0.5) * 30;
                const yPos = (clientY / window.innerHeight - 0.5) * 30;
                
                gsap.to(el, {
                    xPercent: xPos * (index + 1) * 0.2,
                    yPercent: yPos * (index + 1) * 0.2,
                    duration: 1,
                    ease: 'power2.out'
                });
            };

            window.addEventListener('mousemove', onMouseMove);
            return () => window.removeEventListener('mousemove', onMouseMove);
        });
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
            {icons.map((icon, idx) => (
                <div
                    key={idx}
                    className="floating-icon absolute select-none"
                    style={{
                        top: icon.top,
                        left: icon.left,
                        width: icon.size,
                        height: icon.size,
                        filter: icon.filter || 'none'
                    }}
                >
                    <img 
                        src={icon.src} 
                        alt="tech" 
                        className="w-full h-full object-contain blur-[1px] hover:blur-0 transition-all duration-500" 
                    />
                </div>
            ))}
        </div>
    );
};

export default FloatingIcons;
