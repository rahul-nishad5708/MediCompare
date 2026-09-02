const fs = require('fs');
const path = require('path');

const mockDataPath = path.join(__dirname, 'src', 'services', 'mockData.ts');
let content = fs.readFileSync(mockDataPath, 'utf8');

// If it has null bytes from UTF-16LE, let's read as utf16le
if (content.includes('\0')) {
  content = fs.readFileSync(mockDataPath, 'utf16le');
}

// Stable image URLs to round-robin
const validImages = [
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop", // Hospital bed
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop", // Hospital hallway
  "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop", // Waiting room
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop", // Nurse/doctor
  "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"  // Medical equipment
];

let imageIndex = 0;

// Replace all "imageUrl": "..." with valid images
content = content.replace(/"imageUrl":\s*"[^"]+"/g, () => {
  const img = validImages[imageIndex % validImages.length];
  imageIndex++;
  return `"imageUrl": "${img}"`;
});

fs.writeFileSync(mockDataPath, content, 'utf8');
console.log(`Replaced ${imageIndex} image URLs and saved as UTF-8.`);
