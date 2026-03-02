import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function ContactMe() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-40 flex items-center justify-center p-4 pb-20 pointer-events-none"
        >
            <div className="bg-black/80 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-5 md:p-12 w-full max-w-[90vw] lg:max-w-4xl max-h-[80vh] overflow-y-auto pointer-events-auto shadow-[0_0_30px_rgba(6,182,212,0.2)] text-white grid grid-cols-1 md:grid-cols-2 gap-8 custom-scrollbar mt-20 md:mt-0">

                {/* Contact Information */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
                    <p className="text-gray-400 mb-8">
                        Whether you have a project in mind, need a security consultation, or just want to chat about tech — I'd love to hear from you.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-gray-300 hover:text-cyan-300 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                                <Mail size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-cyan-500/70">Email</p>
                                <p className="font-medium break-all text-sm sm:text-base">tomfrancis55st2001@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-300 hover:text-fuchsia-300 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-fuchsia-950/50 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.2)]">
                                <Phone size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-fuchsia-500/70">Phone</p>
                                <p className="font-medium text-sm sm:text-base">+916282296854</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-300 hover:text-emerald-300 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                <MapPin size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-emerald-500/70">Location</p>
                                <p className="font-medium text-sm sm:text-base">Remote / Global</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name" className="text-sm text-cyan-500/70 ml-1">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="bg-black/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600 shadow-inner"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-sm text-cyan-500/70 ml-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="bg-black/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600 shadow-inner"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="flex flex-col gap-1 h-full">
                        <label htmlFor="message" className="text-sm text-cyan-500/70 ml-1">Message</label>
                        <textarea
                            id="message"
                            className="bg-black/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600 resize-none flex-grow min-h-[120px] shadow-inner"
                            placeholder="How can I help you?"
                        ></textarea>
                    </div>

                    <button className="mt-2 group relative w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold py-3 px-6 rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all active:scale-[0.98] shadow-[0_0_15px_rgba(6,182,212,0.5)] border border-cyan-300/50">
                        <span>Send Message</span>
                        <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

            </div>
        </motion.div>
    );
}
