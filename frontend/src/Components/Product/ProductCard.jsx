import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
    return (
        <div className="group bg-white p-4 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-700">
            <Link to={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] rounded-xl mb-6">
                <img
                    loading="lazy"
                    src={`${product.image}?width=400&quality=50`}
                    srcSet={`${product.image}?width=300&quality=50 300w, ${product.image}?width=600&quality=50 600w`}
                    sizes="(max-width: 640px) 100vw, 300px"
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                {product.discount_price && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                        Promo
                    </div>
                )}
            </Link>
            <div className="text-center px-2 pb-2">
                <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-2">{product.category?.name}</p>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-3 group-hover:text-gold-600 transition-colors line-clamp-1">
                    {product.name}
                </h3>
                <div className="flex justify-center items-center space-x-3 font-bold text-sm">
                    {product.discount_price ? (
                        <>
                            <span className="text-red-600">{product.discount_price} DH</span>
                            <span className="text-gray-400 line-through font-light">{product.price} DH</span>
                        </>
                    ) : (
                        <span className="text-black">{product.price} DH</span>
                    )}
                </div>
            </div>
        </div>
    );
}
