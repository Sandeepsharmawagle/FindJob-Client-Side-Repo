const axios = require('axios');

const testLogin = async () => {
  try {
    console.log('Testing login API...');
    
    // Create an instance with cookie support
    const instance = axios.create({
      withCredentials: true
    });
    
    // Add cookie jar support
    const cookieJar = require('tough-cookie').CookieJar;
    const wrapper = require('axios-cookiejar-support').wrapper;
    
    const client = wrapper(instance);
    client.defaults.jar = new cookieJar();

    const response = await client.post('http://localhost:5001/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Login successful:', response.data);
    
    // Now try to access the applications endpoint
    console.log('Testing applications API...');
    const appsResponse = await client.get('http://localhost:5001/api/applications/', {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Applications fetch successful:', appsResponse.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
  }
};

testLogin();