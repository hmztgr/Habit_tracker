#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '..', 'backend', '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigration() {
  try {
    console.log('🚀 Running database migration...');
    
    // Read the migration file
    const migrationPath = path.join(__dirname, 'migrations', 'add_increment_user_points_function.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
    
    console.log('📄 Executing SQL:');
    console.log(migrationSQL);
    
    // Execute the migration
    const { data, error } = await supabase.rpc('exec_sql', { sql: migrationSQL });
    
    if (error) {
      // If the exec_sql function doesn't exist, try running a test query to see if we can connect
      console.log('⚠️  exec_sql function not available, trying direct approach...');
      
      // Test with a simple function creation
      const { error: funcError } = await supabase.rpc('increment_user_points', {
        user_id: '00000000-0000-0000-0000-000000000000', // Test UUID that won't exist
        points_to_add: 0
      });
      
      if (funcError && funcError.message.includes('function increment_user_points')) {
        console.log('✅ Function does not exist, need to create it via Supabase dashboard');
        console.log('');
        console.log('🔧 To manually add the function:');
        console.log('1. Go to your Supabase dashboard');
        console.log('2. Navigate to SQL Editor');
        console.log('3. Run this SQL:');
        console.log('');
        console.log(migrationSQL);
        console.log('');
      } else {
        console.log('✅ Function appears to already exist or there\'s another issue');
        console.log('Error details:', funcError);
      }
    } else {
      console.log('✅ Migration completed successfully');
      console.log('Data:', data);
    }
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

runMigration();