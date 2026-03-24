import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-luxury-black/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-[0.2em] text-gold hover:text-gold-light transition-colors">
                    ZAMN
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-12">
                    <ul className="flex space-x-10 items-center">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-[11px] uppercase tracking-widest text-luxury-gray hover:text-gold transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsCartOpen(true)}
                        className="flex items-center space-x-2 text-luxury-gray hover:text-gold transition-colors relative group"
                    >
                        <ShoppingBag size={18} />
                        <span className="absolute -top-1 -right-2 text-[10px] bg-gold text-luxury-black w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg shadow-gold/20">
                            {cartCount}
                        </span>
                    </motion.button>

                    <Link href="/collections">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 bg-gold text-luxury-black text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-transparent hover:text-gold border border-gold transition-colors duration-200"
                        >
                            Shop Now
                        </motion.button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center space-x-6">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsCartOpen(true)}
                        className="text-luxury-gray hover:text-gold relative"
                    >
                        <ShoppingBag size={20} />
                        <span className="absolute -top-1 -right-2 text-[9px] bg-gold text-luxury-black w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                            {cartCount}
                        </span>
                    </motion.button>
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold transition-colors">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-luxury-soft z-40 flex flex-col items-center justify-center space-y-12 md:hidden"
                    >
                        <ul className="flex flex-col items-center space-y-8">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-2xl uppercase tracking-[0.2em] text-white hover:text-gold transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/collections"
                            onClick={() => setIsOpen(false)}
                            className="px-10 py-4 bg-gold text-luxury-black text-xs uppercase font-bold tracking-[0.2em]"
                        >
                            Shop Now
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
