const fs = require('fs');
const html = fs.readFileSync('ref.html', 'utf8');

const links = html.match(/href="([^"]+)"/g) || [];
console.log("FONTS/CSS:");
console.log(links.filter(l => l.includes('font') || l.includes('css')));

const imgs = html.match(/src="([^"]+\.(png|webp|svg|jpg))"/gi) || [];
console.log("IMAGES:");
console.log(imgs);
