import { Link } from 'react-router-dom';
import { CategorySkeleton } from '../Skeleton';

export default function CollectionSection({ loading, categories }) {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <span className="text-gold-700 text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Explorer par univers</span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black uppercase tracking-tighter">Nos Collections</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {loading ? (
                        [1, 2, 3].map(i => <CategorySkeleton key={i} />)
                    ) : (
                        categories.map((cat) => {
                            let defaultImg = '/images/hero.png';
                            if (cat.name.toLowerCase().includes('homme')) defaultImg = '/images/men.png';
                            if (cat.name.toLowerCase().includes('femme')) defaultImg = '/images/women.png';

                            return (
                                <Link key={cat.id} to={`/shop?category=${cat.slug}`} className="relative h-[300px] sm:h-[400px] group overflow-hidden bg-black rounded-2xl">
                                    <img 
                                        loading="lazy" 
                                        src={`${cat.image || defaultImg}?width=500&quality=50`} 
                                        srcSet={`${cat.image || defaultImg}?width=400&quality=40 400w, ${cat.image || defaultImg}?width=800&quality=40 800w`}
                                        sizes="(max-width: 640px) 100vw, 33vw"
                                        alt={cat.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-70 group-hover:opacity-50" 
                                    />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6 sm:p-8">
                                        <h3 className="text-xl sm:text-2xl font-serif font-bold mb-4 uppercase tracking-widest">{cat.name}</h3>
                                        <span className="px-6 py-2 border border-white text-[10px] font-bold uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                                            Découvrir
                                        </span>
                                    </div>
                                </Link>
                            );
                        })
                    )}
                </div>
            </div>
        </section>
    );
}
