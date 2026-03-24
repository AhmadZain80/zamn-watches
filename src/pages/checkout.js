import { useState } from "react";
import Layout from "@/components/Layout";
import { useCart } from "@/context/CartContext";
import { addOrder } from "@/lib/supabase";
import { motion } from "framer-motion";
import { CreditCard, Truck, CheckCircle2, ChevronRight, Lock } from "lucide-react";
import Link from "next/link";

export default function Checkout() {
    const { cart, formattedTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("cod"); // "cod" or "online"
    const [isOrdered, setIsOrdered] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        phone: "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        const orderData = {
            customer: formData,
            items: cart,
            total: formattedTotal,
            payment_method: paymentMethod
        };

        await addOrder(orderData);
        setIsOrdered(true);
        clearCart();
    };

    if (isOrdered) {
        return (
            <Layout>
                <div className="min-h-screen pt-48 pb-32 flex items-center justify-center bg-luxury-black">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center max-w-lg px-6"
                    >
                        <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8">
                            <CheckCircle2 className="text-gold" size={48} />
                        </div>
                        <h1 className="text-4xl font-heading font-medium text-white mb-4 tracking-widest uppercase">
                            Order Confirmed
                        </h1>
                        <p className="text-luxury-gray mb-12 leading-relaxed italic">
                            Your luxury acquisition has been recorded. Our white-glove team will contact you shortly to coordinate the secure delivery of your masterpiece.
                        </p>
                        <Link
                            href="/"
                            className="inline-block px-12 py-5 bg-gold text-luxury-black text-[11px] uppercase font-bold tracking-[0.3em] hover:bg-white transition-all"
                        >
                            Return to House
                        </Link>
                    </motion.div>
                </div>
            </Layout>
        );
    }

    if (cart.length === 0) {
        return (
            <Layout>
                <div className="min-h-screen pt-48 pb-32 flex items-center justify-center bg-luxury-black">
                    <div className="text-center">
                        <h1 className="text-2xl text-white mb-8 tracking-widest uppercase">Your collection is empty</h1>
                        <Link href="/collections" className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-xs hover:text-white hover:border-white transition-all">
                            Browse Collection
                        </Link>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="pt-48 pb-32 bg-luxury-black min-h-screen">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Checkout Form */}
                        <div className="lg:w-2/3">
                            <h2 className="text-3xl font-heading font-medium text-white mb-12 tracking-widest uppercase border-b border-white/5 pb-8">
                                Checkout
                            </h2>

                            <form onSubmit={handlePlaceOrder} className="space-y-12">
                                {/* Shipping Info */}
                                <div>
                                    <h3 className="text-gold text-[10px] uppercase tracking-[0.4em] mb-8 font-bold">01. Shipping Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] text-luxury-gray uppercase tracking-widest block ml-1">Full Name</label>
                                            <input
                                                required
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full bg-luxury-soft border border-white/10 px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors"
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] text-luxury-gray uppercase tracking-widest block ml-1">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full bg-luxury-soft border border-white/10 px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors"
                                                placeholder="email@example.com"
                                            />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-[10px] text-luxury-gray uppercase tracking-widest block ml-1">Delivery Address</label>
                                            <textarea
                                                required
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                rows="3"
                                                className="w-full bg-luxury-soft border border-white/10 px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors resize-none"
                                                placeholder="Enter your complete address"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] text-luxury-gray uppercase tracking-widest block ml-1">Phone Number</label>
                                            <input
                                                required
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full bg-luxury-soft border border-white/10 px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div>
                                    <h3 className="text-gold text-[10px] uppercase tracking-[0.4em] mb-8 font-bold">02. Acquisition Method</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod("cod")}
                                            className={`p-8 border flex flex-col items-center text-center space-y-4 transition-all ${paymentMethod === "cod" ? "bg-gold/5 border-gold shadow-lg shadow-gold/5" : "bg-luxury-soft border-white/10 hover:border-white/20"}`}
                                        >
                                            <Truck className={paymentMethod === "cod" ? "text-gold" : "text-luxury-gray"} size={32} />
                                            <div>
                                                <span className="text-white text-xs uppercase tracking-widest font-bold block mb-1">Cash on Delivery</span>
                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest">Pay upon secure delivery</span>
                                            </div>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod("online")}
                                            className={`p-8 border flex flex-col items-center text-center space-y-4 transition-all ${paymentMethod === "online" ? "bg-gold/5 border-gold shadow-lg shadow-gold/5" : "bg-luxury-soft border-white/10 hover:border-white/20"}`}
                                        >
                                            <CreditCard className={paymentMethod === "online" ? "text-gold" : "text-luxury-gray"} size={32} />
                                            <div>
                                                <span className="text-white text-xs uppercase tracking-widest font-bold block mb-1">Online Payment</span>
                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest">Credit Card / Secure Portal</span>
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-6 bg-gold text-luxury-black text-[11px] uppercase font-bold tracking-[0.4em] hover:bg-white transition-all shadow-xl shadow-gold/5 flex items-center justify-center space-x-4"
                                >
                                    <Lock size={14} />
                                    <span>Complete Acquisition</span>
                                </button>
                            </form>
                        </div>

                        {/* Summary */}
                        <div className="lg:w-1/3">
                            <div className="bg-luxury-soft border border-white/5 p-10 sticky top-32">
                                <h3 className="text-white text-lg font-heading tracking-widest uppercase mb-10 border-b border-white/5 pb-6">Summary</h3>
                                <div className="space-y-6 mb-10">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center">
                                            <div className="flex items-center space-x-4">
                                                <span className="text-luxury-gray text-xs">{item.quantity}x</span>
                                                <span className="text-white text-[11px] uppercase tracking-wider">{item.name}</span>
                                            </div>
                                            <span className="text-white text-xs tracking-widest">{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4 border-t border-white/5 pt-8">
                                    <div className="flex justify-between items-center text-luxury-gray text-[10px] uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span>{formattedTotal}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-luxury-gray text-[10px] uppercase tracking-widest">
                                        <span>White-Glove Delivery</span>
                                        <span className="text-gold">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between items-center text-white pt-6">
                                        <span className="text-xs uppercase tracking-[0.3em] font-bold">Total</span>
                                        <span className="text-2xl font-heading text-gold font-medium">{formattedTotal}</span>
                                    </div>
                                    <div className="pt-8 text-center">
                                        <Link
                                            href="/collections"
                                            className="text-[9px] text-luxury-gray uppercase tracking-[0.3em] hover:text-gold transition-colors inline-flex items-center space-x-2"
                                        >
                                            <ChevronRight className="rotate-180" size={10} />
                                            <span>Continue Shopping</span>
                                        </Link>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
