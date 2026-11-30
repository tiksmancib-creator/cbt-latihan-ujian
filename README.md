# 📱 CBT Informatika Kelas X (Fase E) - Mobile Edition

Aplikasi Computer Based Test (CBT) berbasis web dengan tampilan **Mobile-First (Handphone)** yang responsif, modern, dan siap langsung dijalankan melalui **Vercel App**.

---

## ✨ Fitur & Ketentuan Baru

1. **Form Identitas Bersih & Ringkas**:
   - Hanya memerlukan **Nama Lengkap Peserta** dan **Kelas / Jurusan** (*Nomor Peserta telah dihapus*).
   - Data nama dan kelas langsung disematkan pada bar atas ujian serta kartu skor akhir.

2. **60 Bank Soal Informatika Kelas X (Statis)**:
   - Terdiri dari **30 Soal Bagian A (Latihan Mandiri)** dan **30 Soal Bagian B (Simulasi Ujian Analitis)**.
   - Materi mencakup:
     - *Berpikir Komputasional* (Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma).
     - *Sistem Komputer & CPU* (Siklus Input-Process-Output, ALU, CU, Register, RAM, SSD/HDD).
     - *Dampak Sosial Informatika* (Sejarah Komputasi, Gig Economy, UU ITE, Keamanan Siber/2FA, SDGs).
   - Dilengkapi kunci jawaban statis dan pembahasan lengkap untuk setiap butir soal.

3. **Tampilan Khusus Handphone (Mobile-First)**:
   - Desain layout ramping menyerupai aplikasi smartphone native.
   - **App Bar Atas**: Menampilkan Nama & Kelas, indikator baterai/progress bar, serta timer countdown (90 menit).
   - **Bottom Sheet Drawer**: Laci daftar nomor soal 1–60 yang dapat dibuka dengan satu ketukan jari.
   - **Fixed Bottom Navigation**: Tombol navigasi (Sebelum, Ragu, Lanjut/Selesai) selalu menempel di bagian bawah layar untuk kemudahan jempol pengguna.
   - **Kartu Hasil & Skor Akhir**: Skor 0–100, status kelulusan (KKM: 75), rincian benar/salah/kosong, tombol Cetak PDF, dan tinjauan kunci jawaban serta pembahasan.

---

## 🚀 Cara Menjalankan & Deploy ke Vercel

### Metode 1: Hubungkan ke Vercel via GitHub (Rekomendasi)
1. Buat repository baru di [GitHub](https://github.com/).
2. Unggah seluruh berkas project ini ke repository tersebut.
3. Buka dashboard [Vercel](https://vercel.com) > Klik **Add New...** > **Project**.
4. Import repository GitHub Anda, lalu klik **Deploy**.
5. Aplikasi CBT handphone Anda siap diakses melalui tautan `https://nama-project.vercel.app`!

### Metode 2: Deploy dengan Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

### Metode 3: Buka Langsung di Browser
Buka file `index.html` menggunakan browser di HP atau komputer Anda. Pada laptop/desktop, aplikasi akan otomatis tampil rapi dalam simulasi bingkai handphone di tengah layar.
