import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { useRouter } from "next/router";
import { useState } from "react";

export default function ProductCard({ product }) {
    const router = useRouter();
    const [isExpanded, setIsExpanded] = useState(false);

    const fullDescription = product.description || "A masterpiece of unparalleled elegance and royal craftsmanship.";
    const words = fullDescription.split(" ");
    const isLong = words.length > 8;
    const truncatedDescription = isLong ? words.slice(0, 8).join(" ") + "..." : fullDescription;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative bg-luxury-soft border border-white/5 hover:border-gold/30 transition-all duration-500 overflow-hidden flex flex-col h-full cursor-pointer shadow-2xl"
            onClick={() => !isExpanded && router.push(`/product/${product.id}`)}
        >
            {/* Image Container with Fixed Aspect Ratio */}
            <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
                {product.badge && (
                    <span className={`absolute top-4 right-4 z-10 px-4 py-1 text-[9px] uppercase font-bold tracking-widest ${product.badge.includes("Only") ? "bg-red-900 text-white" : "bg-gold text-luxury-black"
                        }`}>
                        {product.badge}
                    </span>
                )}

                <img
                    src={product.images?.[0] || product.image_url || product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110 ${product.is_out_of_stock ? "opacity-30 grayscale" : ""}`}
                />

                {product.is_out_of_stock && (
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="bg-red-600/90 text-white px-6 py-2 text-[10px] font-bold uppercase tracking-[0.4em] border border-red-500 shadow-2xl skew-x-[-12deg]">
                            Out of Stock
                        </div>
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <button
                        className="w-full py-4 bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-bold tracking-[0.2em] flex items-center justify-center space-x-2 hover:bg-white hover:text-luxury-black transition-all"
                        onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/product/${product.id}`);
                        }}
                    >
                        <span>View Details</span>
                        <ArrowRight size={14} />
                    </button>
                </div>

                {/* Expanded Description Overlay */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-20 bg-luxury-black/95 p-8 flex flex-col justify-center items-center text-center backdrop-blur-sm"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsExpanded(false)}
                                className="absolute top-4 right-4 text-gold hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] mb-4">Masterpiece Details</h4>
                            <p className="text-white text-sm leading-relaxed mb-6 font-light">
                                {fullDescription}
                            </p>
                            <button
                                onClick={() => router.push(`/product/${product.id}`)}
                                className="text-gold border-b border-gold text-[10px] uppercase tracking-widest pb-1 hover:text-white hover:border-white transition-all"
                            >
                                Visit product page
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Content Segment with Fixed Spacing */}
            <div className="p-8 text-center bg-luxury-soft flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold">
                            {product.category}
                        </span>
                        {product.discount && (
                            <span className="bg-red-600 text-white text-[9px] px-3 py-1 uppercase tracking-widest font-bold">
                                {product.discount}% OFF
                            </span>
                        )}
                    </div>

                    <h3 className="text-xl text-white font-heading font-medium tracking-widest uppercase group-hover:text-gold transition-colors line-clamp-1">
                        {product.name}
                    </h3>

                    <div className="h-12 flex flex-col items-center justify-center">
                        <p className="text-luxury-gray text-[11px] leading-relaxed line-clamp-1 w-full italic">
                            {truncatedDescription}
                        </p>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsExpanded(true);
                            }}
                            className="text-gold text-[9px] uppercase tracking-widest border-b border-gold/0 hover:border-gold transition-all mt-1"
                        >
                            Reveal Detail
                        </button>
                    </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex justify-between items-center">
                    <span className="text-luxury-gray text-[10px] uppercase tracking-[0.2em]">Acquisition</span>
                    <span className="text-white font-bold tracking-[0.2em] text-lg">
                        {product.price}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
