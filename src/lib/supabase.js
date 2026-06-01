/* 
  Supabase Utility - Mock/Real Dual Mode
  This allows us to build the UI first and connect the real DB later.
*/

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Real client (will error if keys are missing or invalid placeholders)
const isValidUrl = (url) => url && url.startsWith('http') && !url.includes('your_supabase_project_url');
const isValidKey = (key) => key && key.length > 20 && !key.includes('your_supabase_anon_key');

export const supabase = (isValidUrl(supabaseUrl) && isValidKey(supabaseAnonKey))
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

if (typeof window !== 'undefined') {
    if (supabase) {
        console.log("✅ Supabase initialized for ZAMN project.");
    } else {
        console.warn("⚠️ Supabase initialization skipped. Check NEXT_PUBLIC_SUPABASE_URL and KEY.");
    }
}

// Initial Data
const INITIAL_PRODUCTS = [
    {
        id: "w1",
        name: "Royal Chrono Gold",
        category: "watches",
        price: "$12,500",
        description: "A masterpiece of gold and precision. Features a 42mm 18K solid gold case and a handcrafted leather strap. The definitive statement of royal legacy.",
        images: ["https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800"],
        badge: "Limited",
        sort_order: 1,
        features: ["18K Solid Gold Case", "Hand-stitched Leather Strap", "Self-winding Movement", "50m Water Resistance"]
    },
    {
        id: "j1",
        name: "Diamond Eternity Bracelet",
        category: "jewelry",
        price: "$8,900",
        description: "Diamonds set in timeless elegance. 5 carats of VVS1 clarity diamonds set in 18K white gold. Crafted for the modern queen.",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800"],
        badge: "Bestseller",
        sort_order: 2,
        features: ["5.0ct Total Weight Diamonds", "VVS1 Clarity / D Color", "18K White Gold", "Hand-set Diamonds"]
    },
    {
        id: "w2",
        name: "Silver Nautilus",
        category: "watches",
        price: "$15,200",
        description: "Engineering meets elegance. A sleek titanium finish with an integrated bracelet and a sunburst blue dial. Inspired by the depths of the ocean.",
        images: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"],
        sort_order: 3,
        features: ["Polished Titanium Case", "Integrated H-link Bracelet", "Sunburst Blue Dial", "Ultra-thin Profile"]
    },
    {
        id: "j2",
        name: "Imperial Emerald Ring",
        category: "jewelry",
        price: "$6,500",
        description: "A rare 3-carat Zambian emerald surrounded by brilliant-cut diamonds. Set in a classic platinum band for ultimate prestige.",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"],
        sort_order: 4,
        features: ["3.0ct Natural Emerald", "Zambian Origin", "Brilliant-cut Halo", "950 Platinum Band"]
    },
    {
        id: "w3",
        name: "Noir Stealth Edition",
        category: "watches",
        price: "$9,800",
        description: "Understated power. Matte black ceramic case with a matching tourbillon and a woven carbon fiber strap. For those who lead in silence.",
        images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"],
        sort_order: 5,
        features: ["Black Ceramic Case", "Skeletonized Dial", "72-hour Power Reserve", "Carbon Fiber Strap"]
    },
    {
        id: "j3",
        name: "Golden Pearl Necklace",
        category: "jewelry",
        price: "$4,200",
        description: "A strand of perfectly matched South Sea golden pearls. Each pearl is selected for its orient and luster, finished with an 18K yellow gold clasp.",
        images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"],
        sort_order: 6,
        features: ["South Sea Golden Pearls", "12-14mm Diameter", "Superior Luster", "18K Yellow Gold Clasp"]
    },
    {
        id: "w4",
        name: "Rose Gold Masterpiece",
        category: "watches",
        price: "$11,000",
        description: "The warmth of rose gold meets the precision of a perpetual calendar. A sophisticated timepiece that tracks time, date, and moon phase.",
        images: ["https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800"],
        sort_order: 7,
        features: ["18K Rose Gold", "Perpetual Calendar", "Moon Phase Complication", "Antiscratch Sapphire Crystal"]
    },
    {
        id: "j4",
        name: "Midnight Sapphire Studs",
        category: "jewelry",
        price: "$3,400",
        description: "Capturing the blue of the midnight sky. Deep blue Ceylon sapphires set in a minimalist white gold four-prong setting.",
        images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800"],
        sort_order: 8,
        features: ["Ceylon Blue Sapphires", "2.5ct Total Weight", "14K White Gold", "Classic 4-Prong Setting"]
    },
    {
        id: "w5",
        name: "Aero Titanium Chrono",
        category: "watches",
        price: "$7,600",
        description: "Inspired by the world of luxury aviation. A sandblasted titanium case with a high-contrast dial for readability in all conditions.",
        images: ["https://images.unsplash.com/photo-1508685096489-7aac29145fe4?auto=format&fit=crop&q=80&w=800"],
        sort_order: 9,
        features: ["Sandblasted Titanium", "Flyback Chronograph", "Oversized Luminous Markers", "Interchangeable Rubber Strap"]
    },
];

const getStoredProducts = () => {
    if (typeof window === 'undefined') return INITIAL_PRODUCTS;
    const stored = localStorage.getItem('zamn_products');
    return (stored ? JSON.parse(stored) : INITIAL_PRODUCTS).sort((a, b) => (a.sort_order || 999) - (b.sort_order || 999));
};

const setStoredProducts = (products) => {
    if (typeof window !== 'undefined') {
        const sorted = [...products].sort((a, b) => (a.sort_order || 999) - (b.sort_order || 999));
        localStorage.setItem('zamn_products', JSON.stringify(sorted));
    }
};

export const getProducts = async () => {
    if (supabase) {
        const { data, error } = await supabase.from('products').select('*').order('sort_order', { ascending: true });
        if (!error) return data;
    }
    return getStoredProducts();
};

export const addProduct = async (product) => {
    if (supabase) {
        // Explicitly only take fields that exist in the database schema
        const sanitized = {
            name: product.name,
            category: product.category,
            price: product.price,
            description: product.description,
            badge: product.badge,
            is_out_of_stock: !!product.is_out_of_stock,
            sort_order: parseInt(product.sort_order) || 0,
            images: Array.isArray(product.images) ? product.images : [],
            features: Array.isArray(product.features) ? product.features : []
        };

        // Remove ID if it's not a real UUID (let DB generate it)
        if (product.id && product.id.length > 20) {
            sanitized.id = product.id;
        }

        console.log("Attempting to insert product:", sanitized.name);
        const { data, error } = await supabase.from('products').insert([sanitized]).select();

        if (error) {
            console.error("Supabase insert error:", error);
            throw error;
        }
        console.log("Product published successfully");
        return data[0];
    }
    // Fallback to localStorage
    const products = getStoredProducts();
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    const updated = [newProduct, ...products];
    setStoredProducts(updated);
    return newProduct;
};

export const updateProduct = async (id, updates) => {
    if (supabase) {
        // Explicitly only take fields that exist in the database schema
        const sanitized = {};
        const validKeys = ['name', 'category', 'price', 'description', 'badge', 'sort_order', 'images', 'features'];
        validKeys.forEach(key => {
            if (updates[key] !== undefined) {
                if (key === 'sort_order') sanitized[key] = parseInt(updates[key]) || 0;
                else sanitized[key] = updates[key];
            }
        });

        const { error } = await supabase.from('products').update(sanitized).eq('id', id);
        if (error) {
            console.error("Supabase update error:", error);
            throw error;
        }
        return sanitized;
    }
    const products = getStoredProducts();
    const updated = products.map(p => p.id === id ? { ...p, ...updates } : p);
    setStoredProducts(updated);
    return updates;
};

export const deleteProduct = async (id) => {
    if (supabase) {
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) {
            console.error("Supabase delete error:", error);
            return false;
        }
        return true;
    }
    const products = getStoredProducts();
    const updated = products.filter(p => p.id !== id);
    setStoredProducts(updated);
    return true;
};

// --- Order Management ---

const getStoredOrders = () => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('zamn_orders');
    return stored ? JSON.parse(stored) : [];
};

const setStoredOrders = (orders) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('zamn_orders', JSON.stringify(orders));
    }
};

export const addOrder = async (order) => {
    const newOrder = {
        ...order,
        id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        status: 'pending',
        created_at: new Date().toISOString()
    };

    if (supabase) {
        const { data, error } = await supabase.from('orders').insert([newOrder]);
        if (!error) return data;
    }

    const orders = getStoredOrders();
    const updated = [newOrder, ...orders];
    setStoredOrders(updated);
    return newOrder;
};

export const getOrders = async () => {
    if (supabase) {
        const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
        if (!error) return data;
    }
    return getStoredOrders();
};

export const updateOrder = async (id, updates) => {
    if (supabase) {
        const sanitized = {};
        const validKeys = ['status']; // Add more fields if needed
        validKeys.forEach(key => {
            if (updates[key] !== undefined) {
                sanitized[key] = updates[key];
            }
        });

        const { error } = await supabase.from('orders').update(sanitized).eq('id', id);
        if (error) {
            console.error("Supabase update error:", error);
            throw error;
        }
        return sanitized;
    }

    // Fallback for localStorage
    const orders = getStoredOrders();
    const updated = orders.map(o => o.id === id ? { ...o, ...updates } : o);
    setStoredOrders(updated);
    return updates;
};

export const deleteOrder = async (id) => {
    if (supabase) {
        const { error } = await supabase.from('orders').delete().eq('id', id);
        if (error) {
            console.error("Supabase delete error:", error);
            return false;
        }
        return true;
    }
    const orders = getStoredOrders();
    const updated = orders.filter(o => o.id !== id);
    setStoredOrders(updated);
    return true;
};

// --- Site Settings Management ---

const getStoredSettings = () => {
    if (typeof window === 'undefined') return {};
    try {
        const stored = localStorage.getItem('zamn_settings');
        if (!stored || stored === "undefined" || stored === "null") return {};
        return JSON.parse(stored);
    } catch (e) {
        console.error("Error loading settings:", e);
        return {};
    }
};

const setStoredSettings = (settings) => {
    if (typeof window !== 'undefined') {
        try {
            const data = JSON.stringify(settings);
            // Defensive check: if payload is over 4MB, it's almost certainly going to fail localStorage
            if (data.length > 4 * 1024 * 1024) {
                const msg = "Database payload too large for local caching. Please connect Supabase for high-resolution images.";
                console.error(msg);
                alert(msg);
                return;
            }
            localStorage.setItem('zamn_settings', data);
        } catch (e) {
            // Silently catch QuotaExceededError to prevent app crash
            const msg = "Local storage limit reached. Changes might not be saved until Supabase is connected.";
            console.error(msg, e);
            alert(msg);
        }
    }
};

export const getSettings = async () => {
    if (supabase) {
        const { data, error } = await supabase.from('settings').select('*');
        if (!error) {
            const settingsMap = {};
            data.forEach(s => settingsMap[s.key] = s.value);
            return settingsMap;
        }
    }
    return getStoredSettings();
};

export const updateSettings = async (key, value) => {
    if (supabase) {
        const { error } = await supabase.from('settings').upsert({ key, value });
        if (!error) return true;
    }
    const settings = getStoredSettings();
    settings[key] = value;
    setStoredSettings(settings);
    return true;
};
