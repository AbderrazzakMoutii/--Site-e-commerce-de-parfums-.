import { Phone, Mail } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="py-20 sm:py-32 bg-black text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full opacity-10 lg:opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black via-transparent to-black z-10"></div>
                <img loading="lazy" src="/founder_portrait.webp" alt="Founder Background" className="w-full h-full object-cover grayscale" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-8 sm:space-y-10 text-center lg:text-left">
                        <div>
                            <span className="text-gold-500 text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] mb-4 sm:mb-6 block">Contact Privilégié</span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight mb-6 sm:mb-8">
                                Une Question ? <br />
                                <span className="text-gold-500">Parlons-en ensemble.</span>
                            </h2>
                            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 font-light italic">
                                "La parfumerie est une histoire de passion. Je m'engage personnellement à vous offrir une expérience d'exception."
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
                            <a href="tel:0663894748" className="group flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl hover:bg-white/10 hover:border-gold-500/50 transition-all duration-500 text-left">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-gold-600/20 group-hover:scale-110 transition-transform flex-shrink-0">
                                    <Phone className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                                </div>
                                <div className="overflow-hidden">
                                    <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Téléphone</span>
                                    <span className="text-lg sm:text-2xl font-bold tracking-tighter truncate block">06 63 89 47 48</span>
                                </div>
                            </a>

                            <a href="mailto:abdooomoutiii@gmail.com" className="group flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl hover:bg-white/10 hover:border-gold-500/50 transition-all duration-500 text-left">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:bg-gold-600 transition-colors flex-shrink-0">
                                    <Mail className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                                </div>
                                <div className="overflow-hidden">
                                    <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Email Personnel</span>
                                    <span className="text-base sm:text-xl font-bold tracking-tight truncate block">abdooomoutiii@gmail.com</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="relative group mt-12 lg:mt-0">
                        <div className="absolute -inset-4 bg-gold-600/20 rounded-[40px] blur-2xl group-hover:bg-gold-600/30 transition-all duration-1000 opacity-50 lg:opacity-100"></div>
                        <div className="relative aspect-[4/5] max-w-md mx-auto rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                            <img loading="lazy" src="/founder_portrait.webp" alt="MOUTII Founder" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
