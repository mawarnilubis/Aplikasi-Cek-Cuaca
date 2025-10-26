// ============================
// src/utils/prediksiCuaca.js
// ============================

const request = require('postman-request');

// Mapping weathercode ke deskripsi dan ikon
const weatherMap = {
  0:  { desc: 'Cerah', icon: '☀️' },
  1:  { desc: 'Sebagian Berawan', icon: '🌤️' },
  2:  { desc: 'Berawan', icon: '☁️' },
  3:  { desc: 'Mendung', icon: '🌥️' },
  45: { desc: 'Berkabut', icon: '🌫️' },
  48: { desc: 'Kabut Beku', icon: '🌫️' },
  51: { desc: 'Gerimis Ringan', icon: '🌦️' },
  53: { desc: 'Gerimis Sedang', icon: '🌦️' },
  55: { desc: 'Gerimis Lebat', icon: '🌧️' },
  61: { desc: 'Hujan Ringan', icon: '🌦️' },
  63: { desc: 'Hujan Sedang', icon: '🌧️' },
  65: { desc: 'Hujan Lebat', icon: '⛈️' },
  71: { desc: 'Salju Ringan', icon: '🌨️' },
  73: { desc: 'Salju Sedang', icon: '❄️' },
  75: { desc: 'Salju Lebat', icon: '❄️' },
  80: { desc: 'Hujan Lokal Ringan', icon: '🌦️' },
  81: { desc: 'Hujan Lokal Sedang', icon: '🌧️' },
  82: { desc: 'Hujan Lokal Lebat', icon: '⛈️' },
  95: { desc: 'Badai Petir Ringan', icon: '⚡' },
  96: { desc: 'Badai Petir Sedang', icon: '⛈️' },
  99: { desc: 'Badai Petir Hebat', icon: '🌩️' }
};

const forecast = (latitude, longitude, callback) => {
  if (!latitude || !longitude) {
    return callback('Koordinat lokasi tidak valid', undefined);
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode,wind_speed_10m,visibility`;

  request({ url, json: true }, (error, response) => {
    if (error) {
      callback('Tidak dapat terkoneksi ke layanan cuaca.', undefined);
    } else if (!response.body.current) {
      callback('Data cuaca tidak tersedia.', undefined);
    } else {
      const data = response.body.current;
      const kode = data.weathercode;
      const kondisi = weatherMap[kode] || { desc: 'Tidak diketahui', icon: '❔' };

      const suhu = data.temperature_2m;
      const angin = data.wind_speed_10m;
      const visibilitas = (data.visibility / 1000).toFixed(1);

      const info = `${kondisi.icon} ${kondisi.desc}. Suhu ${suhu}°C. Angin ${angin} km/h. Visibilitas ${visibilitas} km.`;
      callback(undefined, info);
    }
  });
};

module.exports = forecast;
