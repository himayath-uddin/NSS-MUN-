import fs from 'fs/promises';
import { Jimp } from 'jimp';

async function removeWhite() {
  try {
    const image = await Jimp.read('public/yds-logo.png');
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red   = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue  = this.bitmap.data[idx + 2];
      
      // If the pixel is very close to white
      if (red > 240 && green > 240 && blue > 240) {
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0 (transparent)
      }
    });
    
    // Also crop the whitespace around the logo to make it tighter
    // image.autocrop();

    await image.write('public/yds-logo.png');
    console.log('Successfully made yds-logo.png transparent and overwrote it.');
  } catch (err) {
    console.error(err);
  }
}

removeWhite();
