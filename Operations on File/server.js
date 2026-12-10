const fs = require('fs');

// 1. Write operation
fs.writeFileSync('sample.txt', '24wh1a05a9 - Node.js File Operations');
console.log("File created and data written successfully.");

// 2. Read operation
const data = fs.readFileSync('sample.txt', 'utf8');
console.log("File content:");
console.log(data);

// 3. Append operation
fs.appendFileSync('sample.txt', '\nThis is the appended text.');
console.log("Data appended successfully.");

// Read updated content
const updatedData = fs.readFileSync('sample.txt', 'utf8');
console.log("Updated file content:");
console.log(updatedData);

// 4. Check file existence
if (fs.existsSync('sample.txt')) {
    console.log("File exists.");
} else {
    console.log("File does not exist.");
}

// 5. Get file information
const stats = fs.statSync('sample.txt');

console.log("File Information:");
console.log("File size:", stats.size, "bytes");
console.log("Is it a file?", stats.isFile());
console.log("Is it a directory?", stats.isDirectory());
console.log("Created at:", stats.birthtime);

// 6. Copy file
fs.copyFileSync('sample.txt', 'copySample.txt');

console.log("File copied successfully.");

// 7. Rename file
fs.renameSync('copySample.txt', 'renamedSample.txt');

console.log("File renamed successfully.");

// 8. Delete file
fs.unlinkSync('renamedSample.txt');

console.log("File deleted successfully.");