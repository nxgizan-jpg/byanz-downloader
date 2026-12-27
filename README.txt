BYANNZ DOWNLOADER — PETUNJUK

ISI FOLDER
- index.html       halaman utama
- style.css        desain silver/black
- app.js           interaksi UI
- settings.js      pengaturan mudah diedit
- media/           gambar loading dan cover; ganti gambar di folder ini
- server/          backend Node.js agar API key tidak terlihat di browser

PENTING SOAL API KEY
Key yang dikirim di chat sudah terpapar. Sebaiknya revoke/rotate key itu di RapidAPI lalu pakai key baru di server/.env. Jangan memasukkan key rahasia ke settings.js atau file frontend.

CARA MENJALANKAN FRONTEND
Untuk uji lokal, gunakan server statis (contoh: npx serve .) agar file tidak dibuka lewat file://.
Edit settings.js -> apiServer sesuai alamat backend kamu.

CARA MENJALANKAN BACKEND
1. Masuk ke folder server.
2. Salin .env.example menjadi .env.
3. Isi RAPIDAPI_KEY dengan key BARU.
4. Buka dokumentasi REST tiap API di RapidAPI, lalu isi YOUTUBE_ENDPOINT, TIKTOK_ENDPOINT, INSTAGRAM_ENDPOINT dengan URL endpoint REST yang benar.
5. Periksa parameter permintaan dan bentuk respons API. API berbeda-beda, sehingga server.js mungkin perlu disesuaikan dengan dokumentasi endpoint pilihanmu.
6. Jalankan: npm install
7. Jalankan: npm start
8. Deploy backend ke hosting Node.js dan ubah apiServer di settings.js menjadi URL backend HTTPS tersebut.

CATATAN PENTING
Konfigurasi mcpServers yang diberikan adalah konfigurasi MCP untuk klien yang mendukung MCP, bukan URL endpoint REST yang bisa dipanggil langsung dari website. Karena itu, UI sudah dibuat, tetapi proses download baru akan berfungsi setelah endpoint REST dikonfigurasi dan dites.
Website tidak bisa memeriksa secara otomatis apakah pengunjung benar-benar follow channel WhatsApp. Gate hanya membuka aplikasi setelah pengguna mencentang konfirmasi manual.
Gunakan hanya untuk konten yang kamu miliki atau yang pemiliknya mengizinkan untuk diunduh. Hormati aturan platform dan hak cipta.
Untuk deployment HTTPS, gunakan URL backend HTTPS juga.
