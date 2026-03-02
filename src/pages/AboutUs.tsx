import { motion } from 'framer-motion';

export function AboutUs() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 z-40 flex items-center justify-center p-4 pb-20 pointer-events-none"
        >
            <div className="bg-black/80 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-5 md:p-12 w-full max-w-[90vw] lg:max-w-3xl max-h-[80vh] overflow-y-auto pointer-events-auto shadow-[0_0_30px_rgba(6,182,212,0.2)] text-white custom-scrollbar mt-20 md:mt-0">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
                    About Us
                </h2>

                <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                    <p>
                        Hello! I am <strong className="text-white">Thomas Francis</strong> (aka WhiteDeathGaming (WDG)), a passionate student and technology enthusiast.
                    </p>
                    <p>
                        My journey in tech bridges the gap between creative visual development and robust security.
                        As a <strong className="text-cyan-400">Full Stack Web Developer</strong>, I focus on building highly interactive, aesthetic, and performant web applications using modern stacks like React, Vite, and Three.js.
                    </p>
                    <p>
                        Simultaneously, as a <strong className="text-fuchsia-400">Certified Ethical Hacker</strong>, I deeply understand the importance of secure architecture and data protection, bringing a security-first mindset to all my development projects.
                    </p>
                    <p>
                        When I'm not coding or exploring cybersecurity networks, I'm an avid <strong className="text-emerald-400">gamer</strong> who loves analyzing game mechanics and digital experiences.
                    </p>
                </div>

                <div className="mt-10 pt-8 border-t border-cyan-500/20 flex flex-wrap gap-4">
                    <div className="px-4 py-2 rounded-full bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 text-sm shadow-[0_0_10px_rgba(6,182,212,0.2)]">React / Vite</div>
                    <div className="px-4 py-2 rounded-full bg-fuchsia-950/30 border border-fuchsia-500/30 text-fuchsia-300 text-sm shadow-[0_0_10px_rgba(217,70,239,0.2)]">Three.js / WebGL</div>
                    <div className="px-4 py-2 rounded-full bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 text-sm shadow-[0_0_10px_rgba(6,182,212,0.2)]">Cybersecurity</div>
                    <div className="px-4 py-2 rounded-full bg-fuchsia-950/30 border border-fuchsia-500/30 text-fuchsia-300 text-sm shadow-[0_0_10px_rgba(217,70,239,0.2)]">Penetration Testing</div>
                    <div className="px-4 py-2 rounded-full bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 text-sm shadow-[0_0_10px_rgba(6,182,212,0.2)]">TypeScript</div>
                </div>
            </div>
        </motion.div>
    );
}
