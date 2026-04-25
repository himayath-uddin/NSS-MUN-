fetch('https://youth-diplomacy-summit.vercel.app/')
  .then(r => r.text())
  .then(html => {
    const urls = html.match(/(https?:\/\/[^\"]+\.(png|svg|jpg|webp)|_next\/[^\"]+\.(png|svg|jpg|webp))/ig) || [];
    console.log("Found matches:");
    console.log([...new Set(urls)]);
  });
