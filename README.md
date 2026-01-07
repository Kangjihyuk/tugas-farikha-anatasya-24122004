# 📘 README – Chatbot Toko Busana Berbasis Web

## 🔄 Flow Sistem Chatbot Toko Busana

1. Pengguna membuka website chatbot Toko Busana melalui browser menggunakan perangkat desktop atau mobile.

2. Sistem menampilkan halaman utama website dengan tampilan modern bertema toko busana, menonjolkan kesan fashion, elegan, dan profesional. Tampilan terdiri dari navbar responsif, header informasi toko, serta area chatbot.

3. Pengguna mengetikkan pertanyaan pada chatbot, seperti informasi produk pakaian, ukuran, harga, stok, promo, atau jam operasional toko.

4. Setelah pengguna menekan tombol kirim atau tombol Enter, JavaScript pada sisi frontend mengambil teks pesan dari input chatbot.

5. JavaScript mengirimkan pesan tersebut ke backend menggunakan metode HTTP POST dalam format JSON.

6. Data JSON dikirim ke endpoint n8n Webhook yang telah dikonfigurasi untuk chatbot Toko Busana.

7. n8n menerima request dari website dan memproses pesan melalui workflow yang telah dibuat. Workflow ini dapat berisi logika percakapan, pengelompokan pertanyaan pelanggan, integrasi AI, atau pencarian data produk.

8. Setelah proses selesai, n8n mengirimkan jawaban chatbot kembali ke website dalam bentuk response JSON.

9. Website menerima response JSON dari n8n, kemudian melakukan validasi data untuk memastikan jawaban dapat ditampilkan dengan benar.

10. Jika response mengandung format markdown seperti tanda bintang atau bullet, JavaScript akan membersihkannya agar teks tampil rapi dan mudah dibaca.

11. Jawaban chatbot ditampilkan pada area chat sebagai balasan dari sistem chatbot Toko Busana.

12. Seluruh proses komunikasi antara website dan n8n dicatat pada browser console untuk membantu proses debugging dan pengujian.

13. Apabila terjadi kesalahan seperti webhook tidak aktif, koneksi gagal, atau response kosong, sistem akan menampilkan pesan error yang informatif kepada pengguna.

14. Pengguna dapat melanjutkan percakapan dengan chatbot untuk menanyakan informasi lain seputar produk dan layanan Toko Busana.

Flow ini menggambarkan alur kerja chatbot Toko Busana secara menyeluruh, mulai dari interaksi pengguna di sisi frontend hingga pemrosesan data di backend n8n dan pengiriman jawaban secara real-time.

---

## 🧱 Teknologi yang Digunakan

Aplikasi chatbot Toko Busana ini dibangun menggunakan HTML untuk struktur halaman, CSS untuk desain antarmuka yang responsif dan menarik, serta JavaScript untuk mengatur logika interaksi pengguna dan komunikasi dengan backend. Backend chatbot memanfaatkan n8n sebagai workflow automation yang berfungsi untuk menerima pesan dari website, memproses pertanyaan, dan mengirimkan jawaban secara otomatis.

---

## 🎯 Tujuan Aplikasi

Chatbot ini dikembangkan untuk membantu pemilik dan pelanggan Toko Busana dalam mendapatkan informasi secara cepat dan efisien. Dengan adanya chatbot, pelanggan tidak perlu menunggu respon manual, sementara pemilik toko dapat meningkatkan kualitas layanan, efisiensi komunikasi, dan pengalaman pengguna secara keseluruhan.

---

## ✅ Kesimpulan

Chatbot Toko Busana berbasis HTML, CSS, dan JavaScript yang terhubung dengan n8n merupakan solusi digital yang sederhana namun efektif untuk mendukung layanan informasi toko. Dengan alur sistem yang terstruktur dan tampilan yang modern, chatbot ini dapat menjadi media komunikasi yang interaktif sekaligus meningkatkan profesionalitas Toko Busana di era digital.
