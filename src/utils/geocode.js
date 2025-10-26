const request = require('postman-request');

const geocode = (address, callback) => {
  const place = encodeURIComponent(address);
  const url = `https://nominatim.openstreetmap.org/search?q=${place}&format=json&limit=1`;

  request(
    {
      url,
      json: true,
      headers: { 'User-Agent': 'AplikasiCekCuaca/1.0 (mailto:you@example.com)' } // wajib untuk OSM
    },
    (err, res) => {
      if (err) {
        return callback('Tidak dapat terkoneksi ke layanan OpenStreetMap', undefined);
      } else if (!res.body || res.body.length === 0) {
        return callback('Tidak dapat menemukan lokasi. Lakukan pencarian lokasi yang lain', undefined);
      } else {
        const hit = res.body[0];
        return callback(undefined, {
          latitude: hit.lat,
          longitude: hit.lon,
          location: hit.display_name
        });
      }
    }
  );
};

module.exports = geocode;
