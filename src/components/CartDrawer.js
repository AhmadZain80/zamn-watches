import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
    const router = useRouter();
    const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, formattedTotal } = useCart();

    const handleContinueShopping = () => {
        setIsCartOpen(false);
        if (router.pathname !== "/collections") {
            router.push("/collections");
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-luxury-black border-l border-white/5 z-[101] flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 flex justify-between items-center">
                            <div className="flex items-center space-x-4">
                                <ShoppingBag className="text-gold" size={24} />
                                <h2 className="text-xl font-heading font-medium text-white tracking-widest uppercase">
                                    Your Collection
                                </h2>
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="text-luxury-gray hover:text-white transition-colors p-2"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-grow overflow-y-auto p-8 space-y-8 scrollbar-hide">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="bg-luxury-soft p-8 rounded-full">
                                        <ShoppingBag size={48} className="text-white/10" />
                                    </div>
                                    <p className="text-luxury-gray tracking-widest uppercase text-xs">
                                        The archive is currently empty.
                                    </p>
                                    <Link
                                        href="/collections"
                                        onClick={() => setIsCartOpen(false)}
                                        className="text-gold text-[10px] uppercase font-bold tracking-[0.2em] hover:text-white transition-colors"
                                    >
                                        Explore Collections
                                    </Link>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="flex gap-6 group"
                                    >
                                        <Link
                                            href={`/product/${item.id}`}
                                            onClick={() => setIsCartOpen(false)}
                                            className="relative w-24 h-32 bg-luxury-soft overflow-hidden border border-white/5 flex-shrink-0"
                                        >
                                            <img
                                                src={item.images?.[0] || item.image_url || item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </Link>
                                        <div className="flex-grow flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <Link
                                                        href={`/product/${item.id}`}
                                                        onClick={() => setIsCartOpen(false)}
                                                        className="block group-hover:text-gold transition-colors"
                                                    >
                                                        <h3 className="text-white font-medium text-sm tracking-wide">
                                                            {item.name}
                                                        </h3>
                                                    </Link>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-white/20 hover:text-red-500 transition-colors ml-4"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                                <p className="text-gold text-[10px] uppercase tracking-widest mt-1">
                                                    {item.category}
                                                </p>
                                            </div>
                                            <div className="flex justify-between items-end gap-4">
                                                <div className="flex items-center border border-white/10">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-white/5 transition-colors text-white"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <span className="px-3 text-xs text-white">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-white/5 transition-colors text-white"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>
                                                <span className="text-white font-bold text-sm tracking-widest whitespace-nowrap">
                                                    {item.price}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-8 border-t border-gold/10 bg-luxury-soft/50 space-y-6">
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-[10px] uppercase tracking-[0.3em] opacity-50">Total Value</span>
                                    <span className="text-2xl font-heading font-medium text-gold">{formattedTotal}</span>
                                </div>
                                <Link
                                    href="/checkout"
                                    onClick={() => setIsCartOpen(false)}
                                    className="block w-full py-5 bg-gold text-luxury-black text-[11px] uppercase font-bold tracking-[0.3em] hover:bg-white transition-all text-center shadow-lg shadow-gold/10"
                                >
                                    Proceed to Checkout
                                </Link>
                                <button
                                    onClick={handleContinueShopping}
                                    className="block w-full py-4 border border-white/10 text-white text-[10px] uppercase font-bold tracking-[0.3em] hover:bg-white/5 transition-all"
                                >
                                    Continue Shopping
                                </button>

                                <p className="text-[9px] text-center text-luxury-gray uppercase tracking-widest italic">
                                    Complimentary white-glove delivery included
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
