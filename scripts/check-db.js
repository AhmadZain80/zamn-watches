
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '..', '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function checkConnection() {
    if (!supabaseUrl || !supabaseKey) {
        console.log("Missing credentials in .env.local");
        return;
    }

    console.log(`Connecting to: ${supabaseUrl}`);
    const supabase = createClient(supabaseUrl, supabaseKey);

    const tables = ['products', 'orders', 'settings'];
    for (const table of tables) {
        const { data, error } = await supabase.from(table).select('*').limit(1);
        if (error) {
            console.log(`[X] Table '${table}' check failed: ${error.message}`);
        } else {
            console.log(`[✔] Table '${table}' exists.`);
        }
    }
}

checkConnection();
