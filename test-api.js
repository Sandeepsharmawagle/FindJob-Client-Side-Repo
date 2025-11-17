const axios = require('axios');

// Test the API endpoints
async function testAPI() {
  try {
    console.log('Testing API endpoints...');
    
    // Test auth profile endpoint
    console.log('\n1. Testing /api/auth/profile');
    try {
      const profileResponse = await axios.get('http://localhost:5001/api/auth/profile');
      console.log('Profile response:', profileResponse.data);
    } catch (error) {
      console.log('Profile error (expected without auth):', error.response?.data || error.message);
    }
    
    // Test applications endpoint
    console.log('\n2. Testing /api/applications/');
    try {
      const appsResponse = await axios.get('http://localhost:5001/api/applications/');
      console.log('Applications response:', appsResponse.data);
    } catch (error) {
      console.log('Applications error (expected without auth):', error.response?.data || error.message);
    }
    
    // Test employer jobs endpoint
    console.log('\n3. Testing /api/employer/jobs');
    try {
      const jobsResponse = await axios.get('http://localhost:5001/api/employer/jobs');
      console.log('Employer jobs response:', jobsResponse.data);
    } catch (error) {
      console.log('Employer jobs error (expected without auth):', error.response?.data || error.message);
    }
    
    console.log('\nAPI tests completed.');
  } catch (error) {
    console.error('Test error:', error);
  }
}

testAPI();