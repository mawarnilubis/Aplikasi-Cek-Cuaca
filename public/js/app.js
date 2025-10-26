document.addEventListener('DOMContentLoaded', () => {
  const weatherform = document.querySelector('form');
  const search = document.querySelector('input');
  const pesanSatu = document.querySelector('#pesan-1');
  const pesanDua = document.querySelector('#pesan-2');
  const weatherBox = document.querySelector('#weather-box');
  const weatherIcon = document.querySelector('#weather-icon');

  if (!weatherform) return;

  weatherform.addEventListener('submit', (e) => {
    e.preventDefault();

    const location = search.value.trim();
    if (!location) {
      pesanSatu.textContent = 'Masukkan lokasi terlebih dahulu.';
      weatherBox.style.display = 'block';
      return;
    }

    pesanSatu.textContent = 'Sedang mencari lokasi...';
    pesanDua.textContent = '';
    weatherBox.style.display = 'block';
    weatherIcon.textContent = '🔍';

    fetch('/infocuaca?address=' + encodeURIComponent(location))
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          pesanSatu.textContent = data.error;
          pesanDua.textContent = '';
          weatherIcon.textContent = '❌';
        } else {
          // Pisahkan emoji pertama dari info
          const splitInfo = data.prediksiCuaca.split(' ');
          const icon = splitInfo[0];
          const description = splitInfo.slice(1).join(' ');

          weatherIcon.textContent = icon;
          pesanSatu.textContent = data.lokasi;
          pesanDua.textContent = description;
        }
      })
      .catch(() => {
        pesanSatu.textContent = 'Terjadi kesalahan jaringan.';
        pesanDua.textContent = '';
        weatherIcon.textContent = '⚠️';
      });
  });
});
