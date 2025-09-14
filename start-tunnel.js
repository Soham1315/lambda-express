const localtunnel = require('localtunnel');

(async () => {
  // Expose your local server on port 3000
  const tunnel = await localtunnel({ port: 3000 });

  console.log('Your public URL is:', tunnel.url);

  tunnel.on('close', () => {
    console.log('Tunnel closed');
  });
})();
