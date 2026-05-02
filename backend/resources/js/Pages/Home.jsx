import { Head, Link } from '@inertiajs/react';
import Layout from '@/Components/Layout';
import { ArrowRight, Star, Truck, ShieldCheck, Clock } from 'lucide-react';

export default function Home({ featuredProducts, categories }) {
    return (
        <Layout>
            <Head title="Moutii Parfums - L'élégance à l'état pur" />

            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/images/hero.png" 
                        alt="Luxury Perfume" 
                        className="w-full h-full object-cover scale-105 animate-slow-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                    <div className="max-w-2xl">
                        <span className="inline-block px-4 py-1 mb-6 border border-gold-500/50 text-gold-500 text-xs tracking-[0.3em] uppercase font-bold bg-gold-900/10 backdrop-blur-sm">
                            Nouvelle Collection 2026
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight tracking-tighter">
                            L'essence de <br />
                            <span className="text-gold-500 italic">l'élégance</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
                            Découvrez notre sélection exclusive de parfums rares et envoûtants. 
                            Une signature olfactive pour chaque instant.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                            <Link href="/shop" className="group bg-gold-600 hover:bg-gold-700 text-white px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center shadow-lg shadow-gold-900/20">
                                Découvrir la boutique
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </Link>
                            <Link href="/shop?category=homme" className="bg-transparent border border-white/30 hover:border-white hover:bg-white/10 text-white px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center backdrop-blur-sm">
                                Collection Homme
                            </Link>
                        </div>
                    </div>
                </div>
                
                <div className="absolute bottom-10 right-10 hidden lg:block">
                    <div className="flex space-x-4">
                        <div className="w-12 h-px bg-white/30 mt-3"></div>
                        <span className="text-white/50 text-xs tracking-widest uppercase vertical-text">Scroll to explore</span>
                    </div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="bg-gray-50 py-12 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Truck className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Livraison Gratuite</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Partout au Maroc</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Paiement Sécurisé</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Paiement à la livraison</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Star className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Qualité Premium</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">100% Authentique</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Clock className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Service 24/7</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Support client réactif</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
                        <div>
                            <span className="text-gold-600 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Sélection Exclusive</span>
                            <h2 className="text-4xl font-serif font-bold text-black uppercase tracking-tighter">Nos Incontournables</h2>
                        </div>
                        <Link href="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gold-600 hover:border-gold-600 transition-all">
                            Voir toute la collection
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                        {featuredProducts.map((product) => (
                            <div key={product.id} className="group cursor-pointer">
                                <Link href={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] mb-6">
                                    <img 
                                        src={product.image} 
                                        alt={product.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {product.discount_price && (
                                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                                            -{(100 - (product.discount_price / product.price * 100)).toFixed(0)}%
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            Aperçu Rapide
                                        </button>
                                    </div>
                                </Link>
                                <div className="text-center">
                                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-2">{product.category?.name}</p>
                                    <h3 className="text-lg font-bold uppercase tracking-widest mb-2 group-hover:text-gold-600 transition-colors">{product.name}</h3>
                                    <div className="flex justify-center items-center space-x-3 font-bold">
                                        {product.discount_price ? (
                                            <>
                                                <span className="text-red-600">{product.discount_price} DH</span>
                                                <span className="text-gray-400 line-through text-sm font-light">{product.price} DH</span>
                                            </>
                                        ) : (
                                            <span className="text-black">{product.price} DH</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Collections Banner */}
            <section className="py-12 bg-black overflow-hidden">
                <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
                    <div className="relative h-[600px] group overflow-hidden">
                        <img src="/images/product2.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                            <span className="text-xs uppercase tracking-[0.5em] mb-4">Pour Lui</span>
                            <h2 className="text-5xl font-serif font-bold mb-8 uppercase tracking-tighter">Force & Caractère</h2>
                            <Link href="/shop?category=homme" className="px-10 py-4 border border-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                                Explorer Homme
                            </Link>
                        </div>
                    </div>
                    <div className="relative h-[600px] group overflow-hidden">
                        <img src="/images/product1.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                            <span className="text-xs uppercase tracking-[0.5em] mb-4">Pour Elle</span>
                            <h2 className="text-5xl font-serif font-bold mb-8 uppercase tracking-tighter">Grâce & Douceur</h2>
                            <Link href="/shop?category=femme" className="px-10 py-4 border border-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                                Explorer Femme
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
