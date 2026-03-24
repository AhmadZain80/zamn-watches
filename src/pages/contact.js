import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Contact() {
    return (
        <Layout>
            <section className="pt-48 pb-32 bg-luxury-black">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        title="Royal Concierge"
                        subtitle="At Your Service"
                    />

                    <div className="flex flex-col lg:flex-row gap-20 max-w-6xl mx-auto mt-20">
                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/3 space-y-12"
                        >
                            <div>
                                <h3 className="text-white text-xl mb-8 border-l-2 border-gold pl-4 uppercase tracking-widest text-sm font-bold">Inquiries</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4 group">
                                        <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all">
                                            <Mail size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gold uppercase tracking-widest mb-1">Email</p>
                                            <p className="text-luxury-gray text-sm">concierge@zamn.luxury</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-4 group">
                                        <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all">
                                            <Phone size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gold uppercase tracking-widest mb-1">Direct Line</p>
                                            <p className="text-luxury-gray text-sm">+971 4 000 0000</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-white text-xl mb-8 border-l-2 border-gold pl-4 uppercase tracking-widest text-sm font-bold">Boutique</h3>
                                <div className="flex items-start space-x-4 group">
                                    <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all">
                                        <MapPin size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gold uppercase tracking-widest mb-1">Headquarters</p>
                                        <p className="text-luxury-gray text-sm">
                                            123 Luxury Ave, Prestige District<br />
                                            Dubai, United Arab Emirates
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-white text-xl mb-8 border-l-2 border-gold pl-4 uppercase tracking-widest text-sm font-bold">Follow ZAMN</h3>
                                <div className="flex space-x-4">
                                    {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                        <a key={i} href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-luxury-gray hover:text-gold hover:border-gold transition-all duration-500">
                                            <Icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="lg:w-2/3 bg-luxury-soft p-8 md:p-16 border border-white/5"
                        >
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-luxury-gray">Full Name</label>
                                        <input
                                            type="text"
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold outline-none transition-colors"
                                            placeholder="Alexander ..."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-luxury-gray">Email Address</label>
                                        <input
                                            type="email"
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold outline-none transition-colors"
                                            placeholder="alex@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-luxury-gray">Interest Area</label>
                                    <select className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold outline-none transition-colors">
                                        <option className="bg-luxury-black">General Inquiry</option>
                                        <option className="bg-luxury-black">Custom Timepiece</option>
                                        <option className="bg-luxury-black">Jewelry Collection</option>
                                        <option className="bg-luxury-black">Press & Media</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-luxury-gray">Your Message</label>
                                    <textarea
                                        rows="6"
                                        className="w-full bg-transparent border border-white/10 p-6 text-white focus:border-gold outline-none transition-colors"
                                        placeholder="Tell us about your requirements..."
                                    ></textarea>
                                </div>
                                <button className="w-full py-5 bg-gold text-luxury-black text-[11px] uppercase font-bold tracking-[0.4em] hover:bg-gold-light transition-all shadow-xl shadow-gold/5">
                                    Send Royal Inquiry
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
