import { Link } from 'react-router-dom';

export default function RelatedProducts({ relatedProducts }) {
    if (relatedProducts.length === 0) return null;

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-serif font-bold uppercase tracking-widest mb-12 text-center">Vous aimerez aussi</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {relatedProducts.map((p) => (
                        <Link key={p.id} to={`/products/${p.slug}`} className="group block bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="aspect-square mb-4 overflow-hidden">
                                <img 
                                    loading="lazy" 
                                    src={`${p.image}?width=300&quality=50`} 
                                    srcSet={`${p.image}?width=300&quality=50 300w, ${p.image}?width=600&quality=50 600w`}
                                    sizes="(max-width: 640px) 100vw, 25vw"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xs font-bold uppercase tracking-widest mb-1">{p.name}</h3>
                                <p className="text-sm font-bold text-gold-600">{p.price} DH</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
