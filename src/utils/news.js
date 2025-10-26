const request = require('postman-request');

const fetchNews = (keywords, callback) => {
  const key = process.env.MEDIASTACK_KEY;
  if (!key) return callback('MEDIASTACK_KEY tidak ditemukan di .env', undefined);

  const params = new URLSearchParams({
    access_key: key,
    keywords: keywords || 'indonesia', // lebih umum
    sort: 'published_desc',
    limit: '10'
  });

  const url = `https://api.mediastack.com/v1/news?${params.toString()}`;

  request({ url, json: true }, (err, { body } = {}) => {
    if (err) return callback('Gagal koneksi ke layanan berita', undefined);

    console.log('DEBUG URL:', url);
    console.log('DEBUG RESPONSE:', body);

    if (!body || body.error) {
      console.error('DEBUG body.error:', body?.error);
      return callback('Gagal mengambil berita dari API', undefined);
    }

    if (!body.data || body.data.length === 0) {
      return callback('Tidak ada berita ditemukan.', []);
    }

    callback(undefined, body.data);
  });
};

module.exports = fetchNews;
