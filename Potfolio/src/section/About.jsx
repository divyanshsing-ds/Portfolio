import Globe from '../components/Globe';
import SpotlightCard from '../components/SpotlightCard';

const About = () => {
    return (
        <section className="c-space my-32" id="about">
            <div className="flex flex-col gap-4 mb-16">
                <p className="text-accent font-semibold tracking-widest uppercase text-sm">Get to know me</p>
                <h2 className="head-text">Core Identity & Tech</h2>
            </div>

            <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-6 h-full">
                <div className="col-span-1 xl:row-span-3">
                    <SpotlightCard className="h-full">
                        <div className="grid-container group h-full">
                            <div className="overflow-hidden rounded-2xl">
                                <img src="/assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div>
                                <p className="grid-headtext">Divyansh Singh</p>
                                <p className="grid-subtext">
                                    Full Stack Developer with a deep-seated passion for scalable architecture.
                                    Currently engineering solutions at Shri Shankaracharya Technical Campus.
                                </p>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>

                <div className="col-span-1 xl:row-span-3">
                    <SpotlightCard className="h-full">
                        <div className="grid-container group h-full">
                            <div className="overflow-hidden rounded-2xl">
                                <img src="/assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <p className="grid-headtext">Precision Stack</p>
                                <p className="grid-subtext">
                                    Mastery in JavaScript (React/Node), Express, and MongoDB.
                                    Architecting performance-driven apps with Python, C++, and .NET.
                                </p>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>

                <div className="col-span-1 xl:row-span-4">
                    <SpotlightCard className="h-full">
                        <div className="grid-container group h-full">
                            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center bg-black/20 backdrop-blur-sm border border-white/5">
                                <Globe />
                            </div>
                            <div>
                                <p className="grid-headtext">Global Mobility</p>
                                <p className="grid-subtext">
                                    Based in Bhilai, India. Engineered for remote excellence across all time zones.
                                </p>
                                <a href="#contact" className="btn mt-10 w-full py-3">
                                    Start a Conversation
                                </a>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>

                <div className="xl:col-span-2 xl:row-span-3">
                    <SpotlightCard className="h-full">
                        <div className="grid-container group h-full">
                            <div className="overflow-hidden rounded-2xl relative">
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                                <img src="/assets/grid4.png" alt="grid-4" className="w-full sm:h-[266px] h-fit object-cover sm:object-top group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <div className="z-20">
                                <p className="grid-headtext">The Craft of Code</p>
                                <p className="grid-subtext">
                                    Coding is my primary creative outlet. From Computer Vision with OpenCV to robust
                                    Backend APIs, I build with an uncompromising focus on quality and innovation.
                                </p>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>
            </div>
        </section>

    );
};

export default About;
