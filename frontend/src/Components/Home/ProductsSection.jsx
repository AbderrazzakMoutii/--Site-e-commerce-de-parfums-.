import { Link } from 'react-router-dom';
import { ProductSkeleton } from '../Skeleton';

export default function ProductsSection({ loading, allProducts }) {
    return (
        <section className="py-16 sm:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 sm:mb-16 space-y-6 md:space-y-0 text-center md:text-left">
                    <div>
                        <span className="text-gold-700 text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Catalogue Complet</span>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black uppercase tracking-tighter">Toute notre Collection</h2>
                    </div>
                    <Link to="/shop" className="text-xs sm:text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gold-600 hover:border-gold-600 transition-all">
                        Voir la boutique
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {loading ? (
                        [1, 2, 3, 4, 5, 6, 7, 8].map(i => <ProductSkeleton key={i} />)
                    ) : (
                        allProducts.map((product) => (
                            <div key={product.id} className="group bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500">
                                <Link to={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] rounded-xl mb-6">
                                    <img
                                        loading="lazy"
                                        src={`${product.image}?width=350&quality=40`}
                                        srcSet={`${product.image}?width=350&quality=40 350w, ${product.image}?width=700&quality=40 700w`}
                                        sizes="(max-width: 640px) 50vw, 350px"
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {product.discount_price && (
                                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                                            Promo
                                        </div>
                                    )}
                                </Link>
                                <div className="text-center px-2 pb-2">
                                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] mb-2">{product.category?.name}</p>
                                    <h3 className="text-sm font-bold uppercase tracking-widest mb-3 group-hover:text-gold-600 transition-colors line-clamp-1">{product.name}</h3>
                                    <div className="flex justify-center items-center space-x-3 font-bold">
                                        {product.discount_price ? (
                                            <>
                                                <span className="text-red-600">{product.discount_price} DH</span>
                                                <span className="text-gray-500 line-through text-xs font-light">{product.price} DH</span>
                                            </>
                                        ) : (
                                            <span className="text-black">{product.price} DH</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
