#!/usr/bin/env node

const axios = require('axios');

const API_BASE = 'http://localhost:3006/api/v1';

async function testAPI() {
  try {
    console.log('🧪 Testing HabitTracker API...\n');

    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get('http://localhost:3006/health');
    console.log('✅ Health check:', healthResponse.data);

    // Test 2: Register a test user
    console.log('\n2. Registering test user...');
    const timestamp = Date.now();
    const registerData = {
      email: `test${timestamp}@example.com`,
      username: `testuser${timestamp}`,
      display_name: 'Test User',
      password: 'TestPassword123!',
      bio: 'Test user for API testing',
      country: 'United States',
      state: 'California',
      city: 'San Francisco'
    };

    let authToken;
    try {
      const registerResponse = await axios.post(`${API_BASE}/auth/register`, registerData);
      console.log('✅ User registered:', registerResponse.data);
      authToken = registerResponse.data.data.token;
    } catch (error) {
      if (error.response?.status === 409) {
        console.log('⚠️  User already exists, trying to login...');
        const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
          email: registerData.email,
          password: registerData.password
        });
        console.log('✅ User logged in:', loginResponse.data);
        authToken = loginResponse.data.data.token;
      } else {
        throw error;
      }
    }

    const headers = { Authorization: `Bearer ${authToken}` };

    // Test 3: Get current user
    console.log('\n3. Getting current user...');
    const userResponse = await axios.get(`${API_BASE}/users/me`, { headers });
    console.log('✅ Current user:', userResponse.data);

    // Test 4: Create a habit
    console.log('\n4. Creating test habit...');
    const habitData = {
      name: 'Drink 8 glasses of water',
      description: 'Stay hydrated throughout the day',
      category: 'wellness',
      frequency_type: 'daily',
      is_public: false,
      reminder_time: '08:00'
    };

    const createHabitResponse = await axios.post(`${API_BASE}/habits`, habitData, { headers });
    console.log('✅ Habit created:', createHabitResponse.data);
    const habitId = createHabitResponse.data.data.id;

    // Test 5: Get habits
    console.log('\n5. Getting user habits...');
    const habitsResponse = await axios.get(`${API_BASE}/habits`, { headers });
    console.log('✅ User habits:', habitsResponse.data);

    // Test 6: Complete the habit
    console.log('\n6. Completing habit...');
    const today = new Date().toISOString().split('T')[0];
    const completionData = {
      habit_id: habitId,
      completed_date: today,
      notes: 'Feeling great today!'
    };

    const completeResponse = await axios.post(`${API_BASE}/habits/${habitId}/complete`, completionData, { headers });
    console.log('✅ Habit completed:', completeResponse.data);

    // Test 7: Get user progress
    console.log('\n7. Getting user progress...');
    const progressResponse = await axios.get(`${API_BASE}/users/me/progress`, { headers });
    console.log('✅ User progress:', progressResponse.data);

    // Test 8: Get habits again to see completions
    console.log('\n8. Getting habits with completions...');
    const habitsWithCompletionsResponse = await axios.get(`${API_BASE}/habits`, { headers });
    console.log('✅ Habits with completions:', JSON.stringify(habitsWithCompletionsResponse.data, null, 2));

    console.log('\n🎉 All API tests passed! The backend is working correctly.');

  } catch (error) {
    console.error('\n❌ API test failed:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });
    process.exit(1);
  }
}

testAPI();