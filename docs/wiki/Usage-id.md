<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg?v=a6c923de3bc0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

# Penggunaan

## Satu pramuka

Pilih satu unit kavaleri atau Kapal Pramuka yang dimiliki dan klik **AUTO**. Keterangan alatnya adalah **Jelajahi secara otomatis**. Kavaleri menjelajahi daratan; Kapal Pramuka menjelajahi air. Kelas kapal lainnya tidak termasuk. Pramuka menggunakan sikap pasif dan sikap mereka sebelumnya dipulihkan ketika eksplorasi berhenti.

## Pasukan

Pilih beberapa unit yang memenuhi syarat dan klik **AUTO** sekali. Keterangan alatnya adalah **Jelajahi secara otomatis sebagai regu**. Satu aktivasi membuat regu kavaleri dan regu angkatan laut terpisah ketika kedua jenis dipilih. Setiap regu berbagi tujuan masing-masing, berkumpul kembali ketika terpisah jauh, dan menunggu anggotanya.

Kavaleri menggunakan formasi kolom tertutup dalam permainan. Kapal tidak dapat menggunakan formasi darat, sehingga pasukan angkatan laut menggunakan pergerakan kelompok kapal asli menuju tujuan bersama. Aktivasi terpisah membuat regu independen. Infanteri, warga sipil, pedagang berkuda, kapal penangkap ikan, kapal dagang, kapal perang lainnya, dan unit asing tetap menjalankan tugas mereka.

## Hentikan atau alihkan

Klik **AUTO** lagi ketika unit terpilih yang memenuhi syarat sudah dieksplorasi. Keterangan alat menjadi **Hentikan penjelajahan otomatis**. Perintah manual normal juga membatalkan eksplorasi bagi penerimanya. Memerintahkan satu anggota membuat anggota regu lainnya dan regu lainnya tetap aktif.

## Batasan

Mod tidak pernah mengungkapkan medan tersembunyi atau membaca kedalaman air tersembunyi atau kepemilikan musuh. Tujuan angkatan laut membutuhkan setidaknya satu meter air dan margin yang sudah dieksplorasi sesuai dengan izin pergerakan kapal. Laut, sungai yang dapat diakses, dan danau memenuhi syarat; ini adalah filter air, bukan detektor air asin. Kapal tidak pernah menjelajahi daratan dan kavaleri tidak pernah menjelajahi perairan.

Pencarian jalur asli menangani garis pantai, rintangan, dan rute yang terhubung. Tujuan yang tidak dapat dijangkau untuk sementara diblokir dan target lain dicoba. Mod tidak memulai, menurunkan, memancing, atau berdagang secara otomatis, menjamin cakupan yang lengkap, atau menjamin kelangsungan hidup pramuka. Kapal Pramuka mungkin sudah mengangkut penumpang; eksplorasi tidak mengubahnya.

Jika pengintai berhenti tiba-tiba, lihat [Pemecahan Masalah](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-id).

## Pemulihan otomatis

Buka opsi game asli dan pilih kategori AutoExplorer. Pemulihan diaktifkan secara default untuk pasukan dan penduduk desa yang dapat disembuhkan, termasuk unit yang tidak melakukan penjelajahan. Pada atau di bawah kesehatan 30%, unit berlari menuju penyembuh terdekat yang kompatibel dan menunggu dalam jangkauan penyembuhan. Penyembuh tetap berperilaku normal; mod tidak pernah mencuri penyembuh sekutu atau menggantikan perintah manual penyembuh.

Pada kesehatan 85%, unit melanjutkan antrian pesanan yang disimpan, seperti pengumpulan, pembangunan, pergerakan, atau pertempuran. Seorang penjelajah bergabung kembali dengan pasukan aslinya. Ubah kedua persentase atau nonaktifkan pemulihan di opsi. Batas melanjutkan harus melebihi batas mundur; kombinasi yang tidak valid menggunakan 30% dan 85%.

Tanpa penyembuh ketika kerusakan terjadi, unit akan mempertahankan perintahnya saat ini. Jika penyembuhnya menghilang setelah retret dimulai, ia mencari penyembuh lain; jika tidak ada yang tersisa, ia menunggu hingga tersedia atau Anda memberikan pesanan manual. Perintah manual membatalkan pemulihan dan mengambil prioritas selama sepuluh detik. Pemulihan bereaksi terhadap peristiwa kerusakan dan mengaktifkan fitur tersebut; ia tidak terus-menerus memindai pasukan yang menganggur. Pencarian jalan secara asli masih menentukan apakah seorang penyembuh dapat dijangkau. Pemulihan tidak dapat menjamin kelangsungan hidup.

## Mode dan status eksplorasi

Tombol mode memutar seluruh skuad aktif yang dipilih melalui mode ini. Memilih satu anggota regu akan mengubah regu itu; pasukan darat dan angkatan laut yang terpisah tetap terpisah. Kategori opsi menetapkan default untuk regu baru.

| Modus | Preferensi perutean |
| --- | --- |
| Seimbang | perbatasan terdekat yang terbebani oleh ruang di sekitarnya yang belum dijelajahi. |
| Terdekat | perbatasan terdekat yang diketahui untuk mencakup wilayah sekitarnya terlebih dahulu. |
| Jarak jauh | batas-batas yang diketahui lebih jauh untuk memperluas kepanduan lebih cepat. |

Mode mengubah preferensi tujuan, bukan kecepatan pergerakan, visibilitas, atau kelayakan medan. Kavaleri masih berada di darat dan Kapal Pengintai di air. Tooltip AUTO melaporkan penjelajahan, pengelompokan ulang, menghindari bahaya, menunggu rute lain, atau tidak ada batas yang dapat dijangkau. Ikon penyembuhan melaporkan kemunduran, pemulihan kesehatan, atau menunggu penyembuh untuk unit pemulihan yang dipilih.

## Pemberitahuan penemuan

Penjelajah aktif dapat melaporkan makanan, ikan, kayu, batu, logam, dan pusat sipil musuh yang terlihat di obrolan lokal, dengan koordinat peta. Nonaktifkan pemberitahuan ini di opsi AutoExplorer. Hanya entitas yang saat ini terlihat dalam visi penjelajah yang memenuhi syarat; entitas berkabut dan tersembunyi tidak diperiksa. Pemberitahuan bersifat lokal untuk pemain, bukan pesan yang dikirim ke lawan.

Pemindaian pertama menetapkan garis dasar. Pemindaian selanjutnya dijalankan setiap dua detik simulasi, menggabungkan sumber daya dari jenis yang sama dalam sel jaringan 128 meter, memprioritaskan pusat musuh, dan mengeluarkan paling banyak satu pemberitahuan setiap lima belas detik. Penemuan selama cooldown digabungkan tanpa penundaan banjir. Rekor dibatasi pada 1.024 area per pemain. Pemberitahuan berarti observasi pertama oleh penjelajah aktif, belum tentu merupakan sumber daya yang belum pernah dilihat pemain sebelumnya.

## Koleksi harta karun

Penjelajah aktif secara otomatis mengumpulkan harta karun yang terlihat di dekatnya, termasuk peti sumber daya, kargo terapung, dan bangkai kapal yang dapat dikoleksi. Ini diaktifkan secara default dan dapat dinonaktifkan di opsi AutoExplorer. Benda harus mempunyai komponen harta karun asli; bangkai kapal dekoratif, tambang, hutan, dan sumber daya biasa yang dapat dikumpulkan tidak memenuhi syarat.

Satu anggota yang memenuhi syarat mengumpulkan sementara anggota regu lainnya menunggu. Harta karun dan kolektor terdekat yang dapat dijangkau dipilih bersama-sama, dengan ikatan ID entitas yang deterministik. Pasukan kavaleri dan angkatan laut menjaga target terpisah dan menyimpan harta karun untuk menghindari pengiriman beberapa pasukan untuk mendapatkan hadiah yang sama. Koleksi menggunakan kemampuan, waktu, dan hadiah asli game. Tidak ada sumber daya yang dibuat langsung oleh mod.

Hanya harta karun netral atau milik sendiri yang saat ini terlihat dalam penglihatan penjelajah, paling jauh 64 meter, yang memenuhi syarat. Wilayah musuh tidak termasuk. Keterjangkauan pergerakan asli membuat kavaleri tetap berada di darat dan kapal tetap berada di perairan yang dapat dilayari, termasuk mengumpulkan dari tepi bangkai kapal besar jika dapat dijangkau. Visibilitas diperiksa sebelum metadata target. Tooltip AUTO menunjukkan status pengumpulan.

Setelah pengumpulan, target diambil atau dihilangkan, atau pembatalan, regu melanjutkan pengintaian dan berkumpul kembali jika diperlukan. Perintah manual, pemulihan penyembuh, dan penghindaran asli menjadi prioritas. Menonaktifkan pengumpulan mengakhiri jalan memutar aktif. Pencarian dijalankan satu kali per detik simulasi per regu aktif menggunakan pengatur waktu eksplorasi yang ada. Jalan memutar yang terhenti akan ditinggalkan setelah sepuluh detik tanpa kemajuan, atau tiga puluh detik secara keseluruhan; target yang gagal menunggu enam puluh detik sebelum mencoba lagi, dengan paling banyak 128 entri percobaan ulang per regu.

## Memori bahaya dan ancaman yang terlihat

Buka opsi AutoExplorer untuk mengonfigurasi dua perlindungan independen. Keduanya diaktifkan secara default. Catatan memori kerusakan di mana penjelajah aktif terluka, meskipun penyerang bersembunyi; itu tidak pernah menemukan penyerang itu. Kenangan darat dan air terpisah. Kerusakan baru menyegarkan area tersebut. Menonaktifkan memori akan menghapus catatannya.

| Pengaturan | Bawaan | Nilai yang diperbolehkan |
| --- | --- | --- |
| Durasi memori kerusakan | 120 detik | 15 hingga 600 detik |
| Radius area kerusakan | 48 meter | 16 hingga 128 meter |
| Margin jangkauan serangan musuh ekstra | 24 meter | 8 hingga 64 meter |

Penilaian risiko yang terlihat mempertimbangkan unit musuh dan struktur bersenjata yang dapat merusak penjelajah tersebut, termasuk prajurit individu, kelompok, menara, dan benteng. Kemampuan hanya menangkap dan menyembelih tidak dihitung. Radius penghindaran mencakup jangkauan senjata, ukuran unit dan struktur, serta margin yang dikonfigurasi. Ancaman yang berpindah atau yang baru disembunyikan dinilai ulang setiap detik simulasi; posisi musuh yang tersembunyi tidak pernah diikuti.

Penjelajah menolak tujuan dan segmen titik jalan lurus yang melintasi lingkaran bahaya. Jika sudah terekspos, regu terlebih dahulu mencari rute luar menuju medan yang dijelajahi. Jika tidak ada rute aman yang diketahui tersedia, tooltip AUTO melaporkan bahwa rute tersebut sedang menunggu rute yang lebih aman. Eksplorasi tetap aktif dan mencoba lagi satu kali per detik saat ancaman berpindah atau memori habis masa berlakunya. Jalan memutar harta karun dan pengelompokan kembali menggunakan pemeriksaan risiko yang sama.

Perintah manual dan pemulihan penyembuh tetap mempertahankan prioritas dan perilaku gerakan aslinya. Perlindungan ini berlaku pada eksplorasi, bukan pada perintah yang Anda berikan secara manual atau pada rute retret penyembuh. Ubah ambang batas atau nonaktifkan salah satu pengamanan jika jalur sempit tetap diblokir. Mengubah durasi memori mempengaruhi catatan kerusakan baru; radius juga berlaku untuk catatan yang ada.

Pemeriksaan risiko menggunakan musuh yang terlihat saat ini dalam jarak 192 meter dari penjelajah aktif, hingga 64 area ancaman per domain pergerakan, dan paling banyak 64 area kerusakan yang diingat per pemain. Lokasi kerusakan digabungkan dalam sel sepanjang 32 meter. Pemeriksaan tersebut merupakan heuristik konservatif untuk pemilihan titik jalan. Pencarian jalan secara asli masih menangani medan dan rintangan serta mungkin membengkokkan rute; pemeriksaan ini tidak menjamin kelangsungan hidup atau memprediksi penguatan yang tidak terlihat.

## Rute pasukan pelengkap

Mulailah eksplorasi secara terpisah untuk setiap regu yang ingin Anda koordinasikan. Unit yang diaktifkan bersama tetap menjadi satu regu per domain pergerakan. Pasukan darat yang berbeda menyukai wilayah yang berbeda; regu angkatan laut berkoordinasi dengan regu angkatan laut lainnya secara mandiri. Fitur ini diaktifkan secara default di opsi AutoExplorer.

| Pengaturan | Bawaan | Nilai yang diperbolehkan |
| --- | --- | --- |
| Pemisahan eksplorasi yang diinginkan | 96 meter | 48 hingga 240 meter |
| Memori liputan terkini | 90 detik | 15 hingga 300 detik |

Destinasi baru lebih memilih area yang jauh dari gawang squad lain dan koridor rute yang lurus. Posisi terakhir yang dikunjungi oleh regu lain menerima preferensi penghindaran yang lebih kecil. Skuad tidak menghukum jejaknya sendiri. 32 meter pertama dari setiap koridor yang direncanakan tidak termasuk dalam perbandingan koridor, sehingga memungkinkan kelompok untuk meninggalkan pangkalan yang sama. Tujuan masih mempengaruhi pemilihan area di sana.

Ini lebih merupakan preferensi dan bukan wilayah eksklusif. Jika hanya ada satu perbatasan aman atau jalan sempit yang tersedia, regu dapat membaginya alih-alih berhenti. Mode perutean yang ada masih berlaku. Koordinasi tidak memecah regu, menggabungkan regu, mengungkap medan tersembunyi, atau menjamin tidak ada tumpang tindih. Pencarian jalan secara asli dapat melewati rintangan dan menggunakan jalur bersama.

Pemeriksaan bahaya, penghindaran asli, pemulihan penyembuh, dan perintah manual tetap diprioritaskan. Pasukan yang terpapar mengabaikan koordinasi saat melarikan diri. Pasukan yang berhenti sejenak untuk penyembuhan, pengelompokan kembali, bahaya, atau pengumpulan harta karun melepaskan klaim perbatasan hidup mereka; cakupan yang baru-baru ini diamati tetap ada sampai habis masa berlakunya. Kepemilikan harta karun dan reservasi koleksi mempertahankan perilaku yang ada.

Nonaktifkan rute pelengkap untuk menghapus preferensi area dan koridor serta menghapus memori cakupan. Penghindaran tujuan pasti yang lama masih ada. Perubahan berlaku ketika tujuan berikutnya direncanakan, tanpa terus-menerus mengganggu pergerakan regu. Perubahan durasi cakupan memengaruhi sampel baru atau sampel yang disegarkan. Perubahan pemisahan mempengaruhi pilihan tujuan selanjutnya.

Sampel cakupan posisi penjelajah yang dimiliki sebenarnya satu kali per detik simulasi dalam sel 48 meter, dengan paling banyak 256 rekaman per pemain dan identitas grup terpisah di setiap rekaman. Catatan kadaluarsa akan hilang secara otomatis. Memori cakupan mencatat posisi yang diamati, bukan tujuan yang belum dikunjungi. Koordinasi tidak pernah membaca metadata musuh atau medan tersembunyi.
