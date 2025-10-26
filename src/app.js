// =======================
// src/app.js
// =======================

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') }); // Load file .env
const express = require('express');
const hbs = require('hbs');

// Import utils
const geocode = require('./utils/geocode');
const forecast = require('./utils/prediksiCuaca');
const fetchNews = require('./utils/news'); // (BARU) util berita Mediastack

const app = express();

// =======================
// KONFIGURASI PATH
// =======================
const direktoriPublic   = path.join(__dirname, '../public');
const direktoriViews    = path.join(__dirname, '../templates/views');
const direktoriPartials = path.join(__dirname, '../templates/partials');

// =======================
// SETUP HANDLEBARS (HBS)
// =======================
app.set('view engine', 'hbs');
app.set('views', direktoriViews);
hbs.registerPartials(direktoriPartials);

// =======================
// STATIC ASSETS
// =======================
app.use(express.static(direktoriPublic));

// =======================
// ROUTES (HBS)
// =======================

// Halaman utama
app.get('', (req, res) => {
  res.render('index', {
    judul: '⛅️Aplikasi Cek Cuaca',
    nama: 'Mawarni Lubis'
  });
});

// Halaman bantuan
app.get('/bantuan', (req, res) => {
  res.render('bantuan', {
    judul: 'Bantuan',
    nama: 'Mawarni Lubis',
    teksBantuan: 'Ini adalah teks bantuan'
  });
});

// Halaman tentang
app.get('/tentang', (req, res) => {
  res.render('tentang', {
    judul: 'Tentang Saya',
    nama: 'Mawarni Lubis'
  });
});

// =======================
// HALAMAN BERITA (BARU)
// =======================
app.get('/berita', (req, res) => {
  fetchNews('indonesia', (error, articles) => {
    if (error) {
      return res.render('berita', {
        judul: 'Berita',
        nama: 'Mawarni Lubis',
        articles: [],
        error: 'Gagal mengambil berita dari API.'
      });
    }

    res.render('berita', {
      judul: 'Berita',
      nama: 'Mawarni Lubis',
      articles
    });
  });
});

// =======================
// ROUTE JSON (INFOCUACA)
// =======================
app.get('/infocuaca', (req, res) => {
  if (!req.query.address) {
    return res.send({ error: 'Kamu harus memasukan lokasi yang ingin dicari' });
  }

  geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
    if (error) return res.send({ error });

    forecast(latitude, longitude, (error, dataPrediksi) => {
      if (error) return res.send({ error });

      res.send({
        prediksiCuaca: dataPrediksi,
        lokasi: location,
        address: req.query.address
      });
    });
  });
});

// =======================
// ROUTE API BERITA (JSON)
// =======================
app.get('/api/berita', (req, res) => {
  const keywords = (req.query.keywords || '').trim();
  fetchNews(keywords, (error, articles) => {
    if (error) return res.send({ error });
    res.send({ articles });
  });
});

// =======================
// WILDCARD ROUTES (404)
// =======================

// 404 khusus untuk halaman /bantuan/*
app.get('/bantuan/*', (req, res) => {
  res.render('404', {
    judul: '404',
    nama: 'Mawarni Lubis',
    pesanKesalahan: 'Artikel yang dicari tidak ditemukan.'
  });
});

// 404 umum untuk semua halaman lain
app.get('*', (req, res) => {
  res.render('404', {
    judul: '404',
    nama: 'Mawarni Lubis',
    pesanKesalahan: 'Halaman tidak ditemukan.'
  });
});

// =======================
// MENJALANKAN SERVER
// =======================
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}.`);
});
