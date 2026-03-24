import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#050505] pt-24 pb-12 border-t border-gold/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="text-2xl font-bold tracking-[0.2em] text-gold">
                            ZAMN
                        </Link>
                        <p className="text-luxury-gray text-sm leading-relaxed max-w-xs">
                            The ultimate destination for luxury watches and signature jewelry.
                            Redefining prestige for the modern royal collector.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-8">Navigation</h4>
                        <ul className="space-y-4 text-luxury-gray text-sm">
                            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
                            <li><Link href="/collections" className="hover:text-gold transition-colors">Collections</Link></li>
                            <li><Link href="/about" className="hover:text-gold transition-colors">Brand Legacy</Link></li>
                            <li><Link href="/contact" className="hover:text-gold transition-colors">Royal Concierge</Link></li>
                        </ul>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-8">Collections</h4>
                        <ul className="space-y-4 text-luxury-gray text-sm">
                            <li><Link href="/collections?cat=watches" className="hover:text-gold transition-colors">Luxury Watches</Link></li>
                            <li><Link href="/collections?cat=jewelry" className="hover:text-gold transition-colors">Signature Jewelry</Link></li>
                            <li><Link href="/collections?cat=limited" className="hover:text-gold transition-colors">Limited Editions</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-8">Stay Updated</h4>
                        <p className="text-luxury-gray text-sm mb-6">Join our exclusive royal circle for private releases.</p>
                        <div className="space-y-3">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm focus:border-gold transition-colors outline-none"
                            />
                            <button className="w-full bg-gold py-3 text-luxury-black text-[10px] uppercase font-bold tracking-widest hover:bg-gold-light transition-all">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-luxury-gray space-y-4 md:space-y-0">
                    <p>© 2026 ZAMN Luxury. All Rights Reserved.</p>
                    <div className="flex space-x-8">
                        <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-gold">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
