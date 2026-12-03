
const fs = require('fs');
const path = require('path');

// Get the current directory
const currentDirectory = __dirname;

// Create a file path
const filePath = path.join(currentDirectory, 'message.txt');

// Write data into a file
fs.writeFileSync(filePath, 'Hello! I am learning Node.js modules.');

// Read data from the file
const message = fs.readFileSync(filePath, 'utf8');

console.log('Current directory:', currentDirectory);
console.log('File path:', filePath);
console.log('File content:', message);
