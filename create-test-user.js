#!/usr/bin/env node

const axios = require('axios');

const API_BASE = 'http://localhost:3006/api/v1';

async function createTestUser() {
  try {
    console.log('🎯 Creating a test user with known credentials...\n');

    const timestamp = Date.now();
    const testUser = {
      email: `demo${timestamp}@habittracker.com`,
      username: `demouser${timestamp}`,
      display_name: 'Demo User',
      password: 'Demo123!',
      bio: 'Demo user for testing the application',
      country: 'United States',
      state: 'California',
      city: 'San Francisco'
    };

    console.log('📝 Test User Credentials:');
    console.log(`   📧 Email: ${testUser.email}`);
    console.log(`   🏷️  Username: ${testUser.username}`);
    console.log(`   🔐 Password: ${testUser.password}`);
    console.log('');

    try {
      const response = await axios.post(`${API_BASE}/auth/register`, testUser);
      console.log('✅ Test user created successfully!');
      console.log('🎉 You can now login at http://localhost:3008 with these credentials.');
      
      // Also create a test habit for this user
      const token = response.data.data.token;
      const headers = { Authorization: `Bearer ${token}` };
      
      console.log('\n🏃‍♂️ Creating a test habit...');
      const habitData = {
        name: 'Drink 8 glasses of water',
        description: 'Stay hydrated throughout the day',
        category: 'wellness',
        frequency_type: 'daily',
        is_public: false,
        reminder_time: '08:00'
      };
      
      await axios.post(`${API_BASE}/habits`, habitData, { headers });
      console.log('✅ Test habit created!');
      
    } catch (error) {
      if (error.response?.status === 409) {
        console.log('⚠️  Test user already exists!');
        console.log('🎉 You can login at http://localhost:3008 with the credentials above.');
      } else {
        throw error;
      }
    }

    console.log('\n🌐 Frontend URL: http://localhost:3008');
    console.log('🔗 Backend URL: http://localhost:3006');
    
  } catch (error) {
    console.error('❌ Error creating test user:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });
  }
}

createTestUser();