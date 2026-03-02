import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact Me', path: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between md:justify-center pointer-events-none gap-4 md:gap-0">
            {/* Logo Section */}
            <div className="md:absolute md:left-8 pointer-events-auto flex items-center justify-center">
                <img
                    src="/WDG_3D-Portfolio/logo.png"
                    alt="Logo"
                    className="h-10 w-10 md:h-12 md:w-12 object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] filter brightness-110"
                />
            </div>

            {/* Navigation Links */}
            <div className="flex gap-1 md:gap-2 p-1.5 md:p-2 bg-black/60 backdrop-blur-xl rounded-full border border-cyan-500/30 pointer-events-auto shadow-[0_0_15px_rgba(6,182,212,0.3)] max-w-[95vw] overflow-x-auto custom-scrollbar">
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`px-3 md:px-6 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${isActive
                                ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.5)] border border-cyan-400/50 scale-105'
                                : 'text-gray-400 hover:text-cyan-200 hover:bg-cyan-900/30'
                                }`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
