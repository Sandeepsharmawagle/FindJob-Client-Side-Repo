const axios = require('axios');

// Create an instance with cookie support
const client = axios.create({
  withCredentials: true,
  baseURL: 'http://localhost:5001/api'
});

async function testAuth() {
  try {
    console.log('Testing authentication flow...');
    
    // 1. Login
    console.log('1. Logging in...');
    const loginResponse = await client.post('/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('Login successful:', loginResponse.data);
    console.log('Response headers:', loginResponse.headers);
    
    // 2. Get profile
    console.log('2. Getting profile...');
    const profileResponse = await client.get('/auth/profile');
    console.log('Profile:', profileResponse.data);
    
    // 3. Get applications
    console.log('3. Getting applications...');
    const appsResponse = await client.get('/applications/');
    console.log('Applications:', appsResponse.data);
    
    console.log('All tests passed!');
  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
    if (error.response?.headers) {
      console.error('Response headers:', error.response.headers);
    }
    if (error.response?.data) {
      console.error('Error data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testAuth();