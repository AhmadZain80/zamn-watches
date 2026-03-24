
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '..', '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const INITIAL_PRODUCTS = [
    {
        name: "Royal Chrono Gold",
        category: "watches",
        price: "$12,500",
        description: "A masterpiece of gold and precision. Features a 42mm 18K solid gold case and a handcrafted leather strap.",
        images: ["https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"],
        badge: "Limited",
        sort_order: 1,
        features: ["18K Solid Gold Case", "Self-winding Movement"]
    },
    {
        name: "Diamond Eternity Bracelet",
        category: "jewelry",
        price: "$8,900",
        description: "Diamonds set in timeless elegance. 5 carats of VVS1 clarity diamonds set in 18K white gold.",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"],
        badge: "Bestseller",
        sort_order: 2,
        features: ["5.0ct Total Weight Diamonds", "18K White Gold"]
    }
];

async function seed() {
    if (!supabaseUrl || !supabaseKey) {
        console.error("Missing Supabase credentials.");
        return;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log("Seeding initial products...");
    const { data, error } = await supabase.from('products').insert(INITIAL_PRODUCTS).select();

    if (error) {
        console.error("Seeding error:", error.message);
    } else {
        console.log("Seeding successful! Added", data.length, "products.");
    }
}

seed();
