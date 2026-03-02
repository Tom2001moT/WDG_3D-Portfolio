import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 w-full z-50 p-2 md:p-4 pointer-events-none">
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 max-w-7xl mx-auto px-2 md:px-4 w-full text-[10px] md:text-xs text-gray-500">
                <div className="flex items-center text-center gap-2 pointer-events-auto bg-black/40 px-3 py-1.5 md:py-1 rounded-2xl md:rounded-full backdrop-blur-md border border-cyan-500/20 max-w-full overflow-hidden">
                    <span className="truncate">© {new Date().getFullYear()} Thomas Francis. All rights reserved. @WDG</span>
                </div>

                <div className="flex gap-4 pointer-events-auto bg-black/40 px-4 py-1.5 rounded-full backdrop-blur-md border border-cyan-500/20">
                    <a href="https://github.com/Tom2001moT" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
                        <Github size={14} />
                    </a>
                    <a href="https://www.linkedin.com/in/thomas-francis-552735331/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
                        <Linkedin size={14} />
                    </a>
                    <a href="mailto:tomfrancis55st2001@gmail.com" className="hover:text-cyan-400 transition-colors">
                        <Mail size={14} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
