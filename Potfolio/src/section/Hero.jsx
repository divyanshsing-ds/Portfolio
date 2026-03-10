import { PerspectiveCamera, OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import HackerRoom from "../components/HackerRoom"
import { Suspense } from "react"
import CanvasLoader from "../components/CanvasLoader"
import { useMediaQuery } from "react-responsive"
import { calculateSizes } from "../constants/index.mjs"
import ReactLogo from "../components/ReactLogo"
import Cube from "../components/Cube"
import Rings from "../components/Rings"
import Target from "../components/Target"

const Hero = () => {

    const isSmall = useMediaQuery({ maxWidth: 440 })
    const isMobile = useMediaQuery({ maxWidth: 768 });
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

    const sizes = calculateSizes(isSmall, isMobile, isTablet);

    return (
        <section className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden" id="home">
            <div className="w-full mx-auto flex flex-col items-center sm:mt-36 mt-20 c-space gap-6 z-10 text-center">
                <p className="sm:text-lg text-sm font-semibold text-accent/80 tracking-[0.2em] uppercase font-generalsans">
                    Hi, I am Divyansh Singh <span className="waving-hand">👋🏼</span>
                </p>

                <h1 className="hero_tag text-white tracking-tight">
                    Building <span className="text-gray_gradient">Digital Mastery</span> Through Code
                </h1>

                <p className="max-w-xl text-white/50 sm:text-lg text-base leading-relaxed">
                    Full Stack Developer specializing in robust backends and interactive frontends.
                    Crafting scalable solutions for the modern web.
                </p>

                <div className="flex flex-wrap justify-center items-center gap-6 mt-4">
                    <a href="#projects" className="btn relative">
                        <span className="relative z-10">Explore My Work</span>
                    </a>

                    <div className="flex items-center gap-4">
                        <a href="https://github.com/divyanshsing-ds" target="_blank" rel="noreferrer" className="w-12 h-12 border border-white/10 rounded-2xl flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300">
                            <img src="/assets/github.svg" alt="github" className="w-6 h-6 object-contain" />
                        </a>
                        <a href="https://linkedin.com/in/divyansh-singh" target="_blank" rel="noreferrer" className="w-12 h-12 border border-white/10 rounded-2xl flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300">
                            <span className="text-2xl">💼</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="w-full h-full absolute inset-0">
                <Canvas className="w-full h-full">
                    <Suspense fallback={<CanvasLoader />}>
                        <PerspectiveCamera makeDefault position={[0, 0, 20]} />
                        <HackerRoom
                            position={sizes.deskPosition}
                            rotation={[0.1, -Math.PI, 0]}
                            scale={sizes.deskScale} />

                        <group>
                            <Target position={sizes.targetPosition} />
                            <ReactLogo position={sizes.reactLogoPosition} />
                            <Cube position={sizes.cubePosition} />
                            <Rings position={sizes.ringPosition} />
                        </group>

                        <ambientLight intensity={1.5} />
                        <directionalLight position={[10, 10, 10]} intensity={1.5} castShadow />
                        <pointLight position={[sizes.deskPosition[0], sizes.deskPosition[1] + 2, sizes.deskPosition[2] + 2]} intensity={2} color="#6366f1" />
                        <spotLight position={[0, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#10b981" />
                        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

                    </Suspense>
                </Canvas>
            </div>
        </section>
    )
}

export default Hero
