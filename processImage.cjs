const Jimp = require('jimp');

Jimp.read('public/yds-logo.png')
  .then(image => {
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red   = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue  = this.bitmap.data[idx + 2];
      
      // If the pixel is very close to white (allow for slight compression artifacts)
      if (red > 240 && green > 240 && blue > 240) {
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0 (transparent)
      }
    });

    // We can also crop or resize if it's too big, but the user just complained about it being squashed/square block.
    // The main issue was size in the CSS and the white background.
    
    return image.writeAsync('public/yds-logo-transparent.png');
  })
  .then(() => {
    console.log('Successfully created yds-logo-transparent.png');
  })
  .catch(err => {
    console.error('Error processing image:', err);
  });
