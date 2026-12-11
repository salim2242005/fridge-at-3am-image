# The Fridge at 3 A.M.

[![Competition](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/salim2242005/fridge-at-3am-image/rank.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/salim2242005/fridge-at-3am-image/reward.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)

Entri untuk bounty [One Image: The Fridge at 3 A.M.](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d) di make.fun.

## Gambarnya

Satu frame dari dalam kulkas pada jam 3 pagi: para sisa makanan mengadakan
rapat rahasia di tengah malam. Lima wadah sisa makanan berwajah tersenyum
duduk mengelilingi meja kecil — ketuanya berdiri sambil memberi pengarahan,
di atas meja ada agenda rapat. Di sebelah kiri, karton susu berjaga sambil
memegang senter. Di belakang kanan, kue yang sepotongnya sudah hilang
bersembunyi dengan muka bersalah di samping toples acar. Bohlam kulkas yang
hangat menyala di atas, jam dinding menunjukkan pukul 3, dan embun menempel
di rak-rak yang gelap.

Satu lelucon, terbaca dalam dua detik: rapat rahasia para sisa makanan.

## Cara kerja

`main.ts` (Node 22, tanpa dependensi, tanpa network) membaca ilustrasi
orisinal `fridge.png` yang dikirim bersama repo ini, memvalidasinya sesuai
gate bounty — PNG utuh, maksimal 1 MiB dan 1024×1024 piksel — lalu
menulisnya secara deterministik ke `/output/entry.png` dan memeriksa ulang
bahwa file yang tertulis byte-identik dengan sumbernya.

```sh
node main.ts
# wrote /output/entry.png
# bytes: 584517
# dimensions: 1024x1024
# sha256: 7eb5b3da933c52f95b6ec685137f4631b58cb9ff6906c41fd114221a6890dd82
```

Jalur output bisa diubah dengan variabel lingkungan `ENTRY_OUTPUT` untuk
pengujian lokal; tanpa itu, program menulis ke `/output/entry.png` seperti
yang diminta bounty.

## File

- `main.ts` — program entri
- `fridge.png` — ilustrasi orisinal, 1024×1024, 584.517 byte (di bawah gate 1 MiB)
- `LICENSE` — MIT

## Lisensi

MIT — lihat `LICENSE`.
