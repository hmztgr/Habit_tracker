#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, 'backend', '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkUsers() {
  try {
    console.log('🔍 Checking existing users in database...\n');
    
    const { data: users, error } = await supabase
      .from('users')
      .select('id, email, username, display_name, points, created_at')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('❌ Error fetching users:', error);
      return;
    }
    
    if (users.length === 0) {
      console.log('📭 No users found in the database.');
      console.log('\n💡 To create a test user, you can:');
      console.log('1. Register through the frontend at http://localhost:3008');
      console.log('2. Or I can create one for you with a known password');
      return;
    }
    
    console.log(`📊 Found ${users.length} user(s):\n`);
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. 👤 ${user.display_name}`);
      console.log(`   📧 Email: ${user.email}`);
      console.log(`   🏷️  Username: ${user.username}`);
      console.log(`   🏆 Points: ${user.points}`);
      console.log(`   📅 Created: ${new Date(user.created_at).toLocaleDateString()}`);
      console.log('');
    });
    
    console.log('⚠️  Note: Passwords are hashed and cannot be retrieved.');
    console.log('💡 To access these accounts, you would need to:');
    console.log('   1. Remember the password you used, or');
    console.log('   2. Use the "Forgot Password" feature (if implemented), or');
    console.log('   3. Create a new test account');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkUsers();