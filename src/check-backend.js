#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('\n🔍 TECHZO Backend Health Check\n');
console.log('━'.repeat(50));

// Check 1: Backend folder exists
console.log('\n1️⃣  Checking backend folder...');
const backendPath = path.join(__dirname, 'backend');
if (!fs.existsSync(backendPath)) {
  console.log('   ❌ Backend folder not found!');
  process.exit(1);
}
console.log('   ✅ Backend folder exists');

// Check 2: package.json exists
console.log('\n2️⃣  Checking package.json...');
const packagePath = path.join(backendPath, 'package.json');
if (!fs.existsSync(packagePath)) {
  console.log('   ❌ package.json not found!');
  process.exit(1);
}
console.log('   ✅ package.json found');

// Check 3: node_modules exists
console.log('\n3️⃣  Checking node_modules...');
const nodeModulesPath = path.join(backendPath, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('   ❌ node_modules not found!');
  console.log('   📦 Run: cd backend && npm install');
  process.exit(1);
}
console.log('   ✅ node_modules exists');

// Check 4: server.js exists
console.log('\n4️⃣  Checking server.js...');
const serverPath = path.join(backendPath, 'server.js');
if (!fs.existsSync(serverPath)) {
  console.log('   ❌ server.js not found!');
  process.exit(1);
}
console.log('   ✅ server.js exists');

// Check 5: Backend is running
console.log('\n5️⃣  Checking if backend is running...');
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/health',
  method: 'GET',
  timeout: 3000
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (response.status === 'OK') {
        console.log('   ✅ Backend is running!');
        console.log('   📍 URL: http://localhost:5000');
        console.log('\n✨ All checks passed! Backend is ready.\n');
      } else {
        console.log('   ⚠️  Backend responded but status is not OK');
        console.log('   Response:', response);
      }
    } catch (e) {
      console.log('   ⚠️  Invalid response from backend');
    }
  });
});

req.on('error', (e) => {
  console.log('   ❌ Backend is NOT running!');
  console.log('\n📋 To start the backend:');
  console.log('   1. Open a terminal');
  console.log('   2. cd backend');
  console.log('   3. npm start');
  console.log('\n   Then run this check again.\n');
});

req.on('timeout', () => {
  console.log('   ❌ Connection timeout - backend not responding');
  req.destroy();
});

req.end();
