const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== Job Application Portal Diagnostic Script ===\n');

// Check Node.js installation
console.log('1. Checking Node.js installation...');
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf-8' }).trim();
  const npmVersion = execSync('npm --version', { encoding: 'utf-8' }).trim();
  console.log(`   Node.js version: ${nodeVersion}`);
  console.log(`   npm version: ${npmVersion}`);
} catch (error) {
  console.log('   ERROR: Node.js is not installed!');
  console.log('   Please install Node.js from https://nodejs.org/');
  process.exit(1);
}

console.log('');

// Check MongoDB installation
console.log('2. Checking MongoDB installation...');
try {
  const mongoVersion = execSync('mongod --version', { encoding: 'utf-8' }).split('\n')[0];
  console.log(`   ${mongoVersion}`);
} catch (error) {
  console.log('   WARNING: MongoDB is not installed locally');
  console.log('   You\'ll need to use MongoDB Atlas or install MongoDB');
}

console.log('');

// Check project structure
console.log('3. Checking project structure...');
if (fs.existsSync('server') && fs.existsSync('client')) {
  console.log('   Project structure looks correct');
} else {
  console.log('   ERROR: Project structure is incorrect');
  console.log('   Make sure you\'re in the root directory with server/ and client/ folders');
  process.exit(1);
}

console.log('');

// Check server dependencies
console.log('4. Checking server dependencies...');
if (fs.existsSync('server/package.json')) {
  process.chdir('server');
  if (fs.existsSync('node_modules')) {
    console.log('   Server dependencies are installed');
  } else {
    console.log('   WARNING: Server dependencies not installed');
    console.log('   Run \'npm install\' in the server directory');
  }
  
  // Check .env file
  if (fs.existsSync('.env')) {
    console.log('   Server .env file exists');
  } else {
    console.log('   WARNING: Server .env file not found');
    console.log('   Create a .env file in the server directory with required variables');
  }
  
  // Check uploads directory
  if (fs.existsSync('uploads')) {
    console.log('   Uploads directory exists');
  } else {
    console.log('   Creating uploads directory...');
    fs.mkdirSync('uploads');
    console.log('   Uploads directory created');
  }
  
  process.chdir('..');
} else {
  console.log('   ERROR: server/package.json not found');
  process.exit(1);
}

console.log('');

// Check client dependencies
console.log('5. Checking client dependencies...');
if (fs.existsSync('client/package.json')) {
  process.chdir('client');
  if (fs.existsSync('node_modules')) {
    console.log('   Client dependencies are installed');
  } else {
    console.log('   WARNING: Client dependencies not installed');
    console.log('   Run \'npm install\' in the client directory');
  }
  process.chdir('..');
} else {
  console.log('   ERROR: client/package.json not found');
  process.exit(1);
}

console.log('');
console.log('=== Diagnostic Complete ===');
console.log('');
console.log('Next steps:');
console.log('1. Make sure MongoDB is running');
console.log('2. Check that server/.env has correct values');
console.log('3. Run \'npm run dev\' from the root directory to start both servers');