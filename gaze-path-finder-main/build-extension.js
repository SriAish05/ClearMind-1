// Build script to prepare Chrome Extension
const fs = require('fs');
const path = require('path');

console.log('🔧 Building ClearMind Chrome Extension...');

// Create extension directory structure
const extensionDir = './chrome-extension';
const distDir = './dist';

// Copy built React app to extension
if (fs.existsSync(distDir)) {
  // Copy popup.html from dist
  if (fs.existsSync(path.join(distDir, 'index.html'))) {
    fs.copyFileSync(
      path.join(distDir, 'index.html'),
      path.join(extensionDir, 'popup.html')
    );
    console.log('✅ Copied popup.html');
  }
  
  // Copy assets if needed
  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const extensionAssetsDir = path.join(extensionDir, 'assets');
    if (!fs.existsSync(extensionAssetsDir)) {
      fs.mkdirSync(extensionAssetsDir, { recursive: true });
    }
    
    // Copy CSS and JS files
    fs.readdirSync(assetsDir).forEach(file => {
      fs.copyFileSync(
        path.join(assetsDir, file),
        path.join(extensionAssetsDir, file)
      );
    });
    console.log('✅ Copied assets');
  }
} else {
  console.log('⚠️  No dist directory found. Run "npm run build" first.');
}

// Create simple icons if they don't exist
const iconsDir = path.join(extensionDir, 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
  
  // Create placeholder icon files (in a real project, use proper icons)
  const iconSizes = [16, 32, 48, 128];
  iconSizes.forEach(size => {
    const iconPath = path.join(iconsDir, `icon${size}.png`);
    if (!fs.existsSync(iconPath)) {
      // Create a simple black square as placeholder
      // In production, use proper PNG icons
      fs.writeFileSync(iconPath, '');
      console.log(`📝 Created placeholder icon${size}.png`);
    }
  });
}

console.log('🎉 Chrome Extension build complete!');
console.log('📂 Extension files are in: ./chrome-extension/');
console.log('🚀 To test:');
console.log('   1. Open Chrome/Edge and go to chrome://extensions/');
console.log('   2. Enable "Developer mode"');
console.log('   3. Click "Load unpacked" and select ./chrome-extension/ folder');
console.log('   4. Visit https://www.geeksforgeeks.org/ to test ClearMind');