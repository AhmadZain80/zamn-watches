import "@/styles/globals.css";
import { Playfair_Display, Outfit } from "next/font/google";
import Head from "next/head";
import { CartProvider } from "@/context/CartContext";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
});

export default function App({ Component, pageProps }) {
    return (
        <CartProvider>
            <div className={`${playfair.variable} ${outfit.variable} font-sans`}>
                <Head>
                    <title>ZAMN | Luxury Watches & Jewelry</title>
                    <meta name="description" content="Timeless Beyond Measure. ZAMN Premium Watch and Jewelry House." />
                </Head>
                <Component {...pageProps} />
            </div>
        </CartProvider>
    );
}

