"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.supabaseAuth = exports.supabase = void 0;
const supabase_js_1 = require("@supabase/supabase-js");
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error('Missing Supabase configuration. Please check your environment variables.');
}
// Create Supabase client with service role key for backend operations
exports.supabase = (0, supabase_js_1.createClient)(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
});
// Create client for frontend auth operations
exports.supabaseAuth = (0, supabase_js_1.createClient)(supabaseUrl, process.env.SUPABASE_ANON_KEY || '', {
    auth: {
        autoRefreshToken: true,
        persistSession: true,
    },
});
exports.default = exports.supabase;
