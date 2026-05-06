import { Truck, ShieldCheck, Star, Clock } from 'lucide-react';

export default function FeaturesSection() {
    return (
        <section className="bg-gray-50 py-8 sm:py-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
                    <div className="flex flex-col items-center text-center group p-2">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                            <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600" />
                        </div>
                        <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Livraison Gratuite</h2>
                        <p className="text-[8px] sm:text-[10px] text-gray-500 uppercase tracking-tighter">Partout au Maroc</p>
                    </div>
                    <div className="flex flex-col items-center text-center group p-2">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600" />
                        </div>
                        <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Paiement Sécurisé</h2>
                        <p className="text-[8px] sm:text-[10px] text-gray-500 uppercase tracking-tighter">À la livraison</p>
                    </div>
                    <div className="flex flex-col items-center text-center group p-2">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600" />
                        </div>
                        <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Qualité Premium</h2>
                        <p className="text-[8px] sm:text-[10px] text-gray-500 uppercase tracking-tighter">100% Authentique</p>
                    </div>
                    <div className="flex flex-col items-center text-center group p-2">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600" />
                        </div>
                        <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Service 24/7</h2>
                        <p className="text-[8px] sm:text-[10px] text-gray-500 uppercase tracking-tighter">Support réactif</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
