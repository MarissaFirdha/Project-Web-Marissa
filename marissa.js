const courses = [
    { 
        t: "PENGENALAN WEB", 
        d: "Materi ini menjelaskan dasar-dasar web, mulai dari pengertian World Wide Web, cara kerja web dengan model client–server menggunakan protokol HTTP, hingga peran browser dan server web. Selain itu, dibahas HTML sebagai bahasa dasar untuk menyusun struktur dan menampilkan konten halaman web.", 
        c: "console.log('Hello Pretty World!');", 
        pdf: "https://drive.google.com/file/d/1h_g1RzkAMyByJC895rKhYCWTxOi7CquT/view?usp=sharing",
        g: [
            { nama: "World Wide Web", info: "Menjelajahi sejarah internet dunia." },
            { nama: "Cara Kerja Web", info: "Memahami request browser ke server." },
            { nama: "Pengantar HTML", info: "Mengenal bahasa markup dasar." },
            { nama: "Penulisan Struktur HTML", info: "Membuat kerangka dasar halaman web." }
        ] 
    },
    { 
        t: "BASIC TAG HTML", 
        d: "Materi ini membahas struktur dasar HTML dan tag format dokumen (heading, paragraf, list) untuk membangun halaman web.", 
        c: `<!DOCTYPE html>\n<html>\n<head>\n    <title>Belajar HTML</title>\n</head>\n<body>\n    <h1>Selamat Datang</h1>\n    <p>Ini adalah tag dasar HTML.</p>\n</body>\n</html>`,
        pdf: "https://drive.google.com/file/d/1C8KtqBOdEJrzK9jQc7IulS3mg1BUrNSZ/view?usp=sharing",
        g: [
            { nama: "Tag Dasar Struktur HTML", info: "Menyusun elemen utama halaman web." },
            { nama: "Format Dokumen HTML", info: "Mengatur tata letak teks dan media." }
        ] 
    },
    { 
        t: "FORMAT TEKS DAN KARAKTER KHUSUS", 
        d: "Materi ini mempelajari cara mengatur tampilan tulisan di halaman web menggunakan tag HTML, mulai dari mengubah jenis, ukuran, dan warna huruf (Tag Font), hingga memberikan penekanan seperti cetak tebal, miring, atau garis bawah. Anda juga diajarkan cara menyisipkan karakter khusus (seperti simbol © atau ®) yang tidak ada di keyboard serta membuat teks bergerak interaktif dengan fitur marquee. Intinya, materi ini adalah panduan dasar untuk mempercantik teks dan elemen visual agar dokumen web lebih informatif dan menarik.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title>Demo Format Teks & Karakter Khusus</title>
</head>
<body>
    <font face="Arial" color="purple" size="4">
        Membangun website memerlukan HTML, CSS, dan JavaScript.
    </font>

    <br><br>

    <b><i><u>Maju terus pantang mundur</u></i></b>

    <br><br>

    Indonesia negara <big>kepulauan</big> dengan banyak <small>suku bangsa</small> dan <s>adat istiadat</s>.

    <br><br>

    Rumus Kimia Gula: C<sub>12</sub>H<sub>22</sub>O<sub>11</sub><br>
    Persamaan Matematika: X<sub>1</sub><sup>2</sup> + Y<sub>1</sub><sup>3</sup>

    <br><br>

    <p>
        Hak Cipta: &copy; 2025<br>
        Merek Terdaftar: &reg;<br>
        Trade Mark: &trade;
    </p>

    <marquee color="blue">Selamat datang di Pembelajaran Web 1!</marquee>
</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/121apLJos0kbz5IWG5txPAAXo_thMI9UU/view?usp=sharing",
        g: [
            { nama: "Format Teks", info: "Mengatur tampilan atau gaya visual tulisan (seperti warna, tebal, dan miring)." },
            { nama: "Karakter Khusus", info: "Digunakan untuk menampilkan simbol unik (seperti ©, ®, atau spasi) melalui kode HTML." }
        ] 
    },
    { 
        t: "MEDIA & MULTIMEDIA", 
        d: "Materi ini membahas teknik penyisipan elemen multimedia pada HTML, yang mencakup penggunaan tag <img> untuk menampilkan gambar dengan berbagai atribut seperti ukuran dan posisi, serta fitur image map untuk menciptakan area yang dapat diklik pada gambar. Selain itu, dijelaskan pula cara mengintegrasikan suara menggunakan tag embed atau bgsound serta video melalui tag video pada HTML5 yang mendukung format MP4, WebM, dan Ogg. Pembahasan juga mencakup pembuatan favicon untuk ikon address bar serta penerapan JavaScript sederhana untuk mengatur fungsi kontrol video seperti putar, jeda, dan penyesuaian ukuran tampilan di browser.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title> Materi untuk menampilkan GAMBAR, SUARA DAN VIDEO</title>
    <link rel="shortcut icon" href="image/favicon.ico">
</head>
<body>

    <h3>Gambar & Area Klik</h3>
    <img src="image/me.jpg" width="145" height="126" usemap="#picturemap" alt="gambarku">
    <map name="picturemap">
        <area shape="rect" coords="0,0,82,126" href="a.htm" title="bagianA">
        <area shape="circle" coords="90,58,3" href="b.htm" alt="bagianB">
    </map>

    <hr>

    <h3>Pemutar Musik</h3>
    <embed src="music/davesite.mp3" width="145" height="60" loop="true" autoplay="false" hidden="false"></embed>
    <hr>

    <h3>Video Dokumenter</h3>
    <video width="400" controls>
        <source src="video1.mp4" type="video/mp4">
        <source src="video1.ogg" type="video/ogg">
        Browser anda tidak support video pada HTML5.
    </video>

</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/1yieNy7QWXYosIGw9KdW2R99wmg_zd9JQ/view?usp=sharing",
        g: [
            { nama: "Gambar", info: "Menggunakan tag img untuk menampilkan file berformat GIF atau JPG. Memiliki atribut src (sumber), alt (teks alternatif), serta ukuran width dan height. Terdapat juga fitur Image Map untuk membuat area gambar yang bisa diklik." },
            { nama: "Suara", info: "Menggunakan tag embed atau bgsound untuk file berformat MP3, WAV, atau MID. Pengaturannya meliputi autoplay (putar otomatis), loop (ulang), dan volume." },
            { nama: "Video", info: "Menggunakan tag video pada HTML5 yang mendukung format MP4, WebM, dan Ogg. Dilengkapi dengan atribut controls untuk navigasi dan dapat dikendalikan ukurannya menggunakan JavaScript." }
        ] 
    },
    { 
        t: "HYPERLINK", 
        d: "Materi ini membahas tentang pembuatan Form dalam HTML yang berfungsi sebagai sarana interaksi untuk mengumpulkan data dari pengguna. Komponen utama dalam form meliputi berbagai tipe input seperti teks (text), kata sandi (password), kotak centang (checkbox), tombol radio (radio button), hingga menu pilihan (select). Setiap elemen input dikelola menggunakan atribut seperti name untuk identitas data dan value untuk nilai datanya, serta diakhiri dengan tombol submit untuk mengirimkan informasi tersebut atau reset untuk mengosongkan formulir. Dengan memahami struktur ini, pengembang web dapat menciptakan fitur pendaftaran atau penginputan data yang fungsional dan terorganisir.", 
        c: `<!DOCTYPE html>
<html lang="id">
<head>
    <style>
        body { font-family: 'Poppins', sans-serif; background: #fff5fb; display: flex; justify-content: center; padding: 40px; }
        .link-card { background: white; width: 350px; padding: 25px; border-radius: 20px; box-shadow: 0 10px 30px rgba(255, 143, 171, 0.2); border: 1px solid #ff8fab; }
        h3 { color: #ff8fab; text-align: center; margin-bottom: 20px; font-family: 'Playfair Display', serif; }
        
        .nav-link { display: block; background: #fce4ec; color: #5d4037; text-decoration: none; padding: 12px; margin: 10px 0; border-radius: 12px; transition: 0.3s; font-size: 14px; font-weight: 600; text-align: center; }
        .nav-link:hover { background: #ff8fab; color: white; transform: scale(1.05); }
        span { display: block; font-size: 11px; color: #888; margin-bottom: 5px; }
    </style>
</head>
<body>

<div class="link-card">
    <h3>🌸 My Links</h3>
    
    <span>1. Link Internal (Relative)</span>
    <a href="profil.html" class="nav-link">Ke Halaman Profil</a>

    <span>2. Link Eksternal (Absolute)</span>
    <a href="http://www.google.com" class="nav-link" target="_blank">Cari di Google</a>

    <span>3. Navigasi Cepat (Anchor)</span>
    <a href="#bagian-bawah" class="nav-link">Lompat ke Bawah</a>

    <span>4. Kontak Admin</span>
    <a href="mailto:admin@univ.ac.id" class="nav-link">Kirim Email ✨</a>
</div>

</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/1sFfiA32c08ORUEsQBPDC6_hn4t-lwV67/view?usp=sharing",
        modal: "Info: Gunakan target='_blank' untuk membuka link di tab baru.",
        g: [
            { nama: "Link Relative", info: "Digunakan untuk menghubungkan halaman-halaman yang berada dalam satu folder atau website yang sama tanpa perlu menuliskan alamat lengkapnya, cukup nama filenya saja." },
            { nama: "Link Absolute", info: "Berfungsi untuk membuat tautan ke halaman web di luar situs Anda, sehingga memerlukan penulisan URL lengkap (termasuk http:// atau https://)." },
            { nama: "Link Anchor", info: "Merupakan navigasi internal dalam satu halaman yang sama, biasanya digunakan untuk memudahkan pembaca melompat ke bagian tertentu pada halaman yang sangat panjang menggunakan simbol #." },
            { nama: "Link Email", info: "autan khusus yang menggunakan perintah mailto: untuk secara otomatis membuka aplikasi pengelola email pengguna dan mengarahkannya ke alamat email tujuan yang ditentukan." }
        ] 
    },
    { 
        t: "BULLET NUMBERING DAN LIST", 
        d: "Materi ini menjelaskan bahwa pembuatan daftar dalam HTML dilakukan menggunakan beberapa jenis tag, yaitu Ordered List (ol) untuk penomoran otomatis seperti huruf atau angka , Unordered List (ul) untuk daftar menggunakan simbol atau bullet seperti lingkaran dan kotak , serta Menu List (menu) untuk daftar item tanpa penomoran maupun simbol. Selain itu, terdapat Definition List (dl) yang berfungsi untuk menampilkan istilah beserta penjelasannya melalui tag (dt) untuk data dan (dd) untuk definisinya. Setiap item dalam daftar ol, ul, maupun menu harus menggunakan tag li , dan seluruh jenis list ini dapat disusun secara bertingkat atau multi-level untuk mempresentasikan struktur data yang lebih kompleks.", 
        c: `<ol type="A">
    <li>Jakarta</li>
    <li>Bandung</li>
</ol>

<ul type="square">
    <li>Kampus</li>
    <li>Renang</li>
</ul>

<dl>
    <dt>Website</dt>
    <dd>Laman informasi pada browser.</dd>
</dl>`, 
        pdf: "https://drive.google.com/file/d/1J-2E9-TwuiOSXDVu4jBOiMh5JdrJ3Bu9/view?usp=sharing",
        g: [
            { nama: "Numbering", info: "Digunakan untuk daftar berurutan dengan penomoran otomatis. Spesifikasinya menggunakan atribut type untuk menentukan gaya nomor, seperti 1 (angka), A/a (huruf), atau I/i (Romawi)." },
            { nama: "Bullet", info: "Digunakan untuk daftar poin tanpa urutan angka. Spesifikasinya memiliki tiga pilihan simbol utama melalui atribut type, yaitu disc (bulatan hitam), circle (lingkaran kosong), dan square (kotak hitam)." },
            { nama: "Menu List (Daftar Menu)", info: "Daftar yang menampilkan item tanpa nomor maupun bullet. Secara spesifik digunakan untuk menyusun daftar informasi sederhana seperti jenjang pendidikan." },
            { nama: "Definition List (DL)", info: "Daftar khusus untuk menyajikan istilah dan penjelasannya. Strukturnya terdiri dari dt untuk nama data/istilah dan dd untuk uraian definisinya." }
        ] 
    },
    { 
        t: "TABEL", 
        d: "Materi ini membahas penggunaan tabel dalam HTML sebagai alat untuk mengorganisir informasi dan mengatur tata letak halaman agar lebih terstruktur dan profesional. Melalui penggunaan tag utama table yang dilengkapi dengan komponen baris tr, judul kolom th, dan sel data td, pengguna dapat menyajikan data dalam format baris dan kolom yang rapi. Keunggulan teknis yang dijelaskan meliputi pengaturan estetika seperti border, cellpadding, dan cellspacing, serta fitur lanjutan seperti colspan dan rowspan yang memungkinkan penggabungan sel untuk membuat tabel yang lebih kompleks dan efektif. Dengan memahami atribut perataan posisi (alignment) baik secara horizontal maupun vertikal, mahasiswa diharapkan mampu mempraktikkan pembuatan struktur tabel yang efektif, seperti pada pembuatan biodata atau pengaturan konten visual di dalam sebuah halaman web.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title>Mastering HTML Table</title>
</head>
<body>

    <h2 align="center">Jadwal Kursus Web</h2>

    <table border="1" cellpadding="10" cellspacing="0" align="center" width="80%">
        <caption style="margin-bottom: 10px;"><b>Tabel 1: Agenda Belajar</b></caption>
        
        <tr bgcolor="#3498db" style="color: white;">
            <th>Hari</th>
            <th>Materi Utama</th>
            <th>Durasi</th>
        </tr>

        <tr>
            <td rowspan="2" align="center"><b>Senin</b></td>
            <td>Dasar HTML & List</td>
            <td align="center">2 Jam</td>
        </tr>
        <tr>
            <td>Pembuatan Tabel</td>
            <td align="center">2 Jam</td>
        </tr>

        <tr>
            <td align="center"><b>Selasa</b></td>
            <td colspan="2" align="center" bgcolor="#f1c40f"><i>Project Mandiri: Profil Wisata</i></td>
        </tr>
    </table>

</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/1stVlYKD6mtlQV_slGkdVmg3BhzU9tRIs/view?usp=sharing",
        g: [
            { nama: "Colspan", info: "Digunakan untuk menggabungkan kolom sehingga sel tampak melebar ke samping." },
            { nama: "Rowspan", info: "Digunakan untuk menggabungkan baris sehingga sel tampak memanjang ke bawah." },
            { nama: "Table Style", info: "Mengatur border, cellpadding, dan cellspacing untuk kerapihan." },
            { nama: "Alignment", info: "Mengatur posisi teks (rata kiri, tengah, kanan)." }
        ] 
    },
    { 
        t: "FORM", 
        d: "Materi Form dalam HTML adalah komponen interaktif yang berfungsi untuk mengumpulkan berbagai data dari pengguna, seperti biodata, informasi transaksi online, hingga umpan balik, secara sistematis. Secara spesifik, form bekerja dengan membungkus elemen-elemen input di dalam tag form yang memiliki atribut action untuk menentukan lokasi pemrosesan data dan method (get atau post) sebagai metode pengirimannya. Struktur ini memungkinkan penggunaan beragam jenis kontrol, mulai dari input type= text untuk data singkat, radio dan checkbox untuk pilihan tunggal atau ganda, hingga select untuk daftar dropdown dan textarea untuk masukan teks panjang. Seluruh interaksi ini diakhiri dengan tombol submit untuk mengeksekusi pengiriman data ke program tujuan atau tombol reset untuk mengosongkan kembali seluruh isi formulir.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title>Materi Form Interaktif</title>
</head>
<body style="font-family: 'Segoe UI', sans-serif; background-color: #fff5fb; display: flex; justify-content: center; padding: 50px;">

    <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); width: 350px;">
        <h2 style="color: #ff8fab; text-align: center; margin-bottom: 20px;">🌸 Registrasi Baru</h2>
        
        <form action="simpan.php" method="post">
            
            <label>Nama Lengkap:</label><br>
            <input type="text" name="nama" placeholder="Masukkan nama..." style="width: 100%; padding: 8px; margin: 10px 0; border: 1px solid #ff8fab; border-radius: 5px;">

            <label>Jenis Kelamin:</label><br>
            <div style="margin: 10px 0;">
                <input type="radio" name="jkel" value="L"> Laki-laki 
                <input type="radio" name="jkel" value="P"> Perempuan
            </div>

            <label>Pekerjaan:</label><br>
            <select name="kerja" style="width: 100%; padding: 8px; margin: 10px 0; border: 1px solid #ff8fab; border-radius: 5px;">
                <option value="Mahasiswa">Mahasiswa</option>
                <option value="Tani">Tani</option>
                <option value="Karyawan">Karyawan</option>
            </select>

            <label>Hobi:</label><br>
            <div style="margin: 10px 0;">
                <input type="checkbox" name="hobi" value="Reading"> Reading
                <input type="checkbox" name="hobi" value="Sport"> Sport
            </div>

            <div style="text-align: center; margin-top: 20px;">
                <input type="submit" value="Kirim" style="background-color: #ff8fab; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer;">
                <input type="reset" value="Batal" style="background-color: #fce4ec; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer;">
            </div>

        </form>
    </div>

</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/1oZlPX7F_icGa2pgxSvhSTk7btUH0ohiJ/view?usp=sharing",
        g: [
            { nama: "Tag Form", info: "Digunakan untuk membungkus seluruh elemen input dengan atribut action (lokasi proses data) dan method (cara pengiriman data seperti get atau post)." },
            { nama: "Input Kontrol", info: "digunakan untuk berbagai jenis data, seperti type= text untuk nama atau NIM, type= radio untuk pilihan tunggal (seperti jenis kelamin), dan type= checkbox untuk pilihan yang bisa lebih dari satu." },
            { nama: "Input Text", info: "Digunakan untuk menerima data berupa angka atau teks singkat, seperti untuk pengisian NIM atau Nama." },
            { nama: "Tombol Aksi", info: "Terdiri dari tombol submit yang berfungsi untuk mengirimkan seluruh data yang telah diisi ke server, sedangkan tombol reset digunakan untuk menghapus semua inputan dan mengembalikannya ke kondisi awal." }
        ] 
    },
    { 
        t: "FRAME", 
        d: "Materi Frame dalam HTML merupakan teknik pengaturan tata letak yang memungkinkan Anda membagi jendela browser menjadi beberapa bagian independen untuk menampilkan dokumen berbeda secara bersamaan dalam satu layar. Uniknya, dalam struktur ini tag body digantikan sepenuhnya oleh elemen frameset yang berperan sebagai kerangka utama untuk mengatur pembagian baris (rows) atau kolom (cols) menggunakan satuan piksel maupun persentase. Dengan mengintegrasikan atribut seperti src untuk memanggil file dan name sebagai identitas target, Anda dapat menciptakan sistem navigasi yang sangat efisien, di mana menu pada satu bagian layar dapat secara dinamis mengubah konten di bagian layar lainnya tanpa memuat ulang seluruh halaman. Teknik ini memberikan kendali penuh bagi pengembang untuk membangun arsitektur website yang terorganisir, profesional, dan interaktif bagi pengguna.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title>Website Interaktif - Materi Frame</title>
</head>

<frameset rows="18%, 74%, 8%" border="6" bordercolor="#ff8fab">
    
    <frame srcdoc="
        <body style='background:linear-gradient(to right, #ff8fab, #ffb7c5); color:white; text-align:center; font-family:sans-serif; padding-top:10px;'>
            <h1 style='margin:0;'>🌸 MY WEB FRAME</h1>
            <p style='margin:0;'>Teknik Informatika - Universitas Pamulang</p>
        </body>" name="atas" noresize scrolling="no">

    <frameset cols="20%, 80%">
        <frame srcdoc="
            <body style='background:#fff5fb; font-family:sans-serif; padding:15px;'>
                <h3 style='color:#ff8fab; border-bottom:2px solid #ff8fab;'>MENU</h3>
                <ul style='list-style:none; padding:0; line-height:2.5;'>
                    <li><a href='#' style='text-decoration:none; color:#5d4037;'>🏠 Home</a></li>
                    <li><a href='#' style='text-decoration:none; color:#5d4037;'>👤 Profil</a></li>
                    <li><a href='#' style='text-decoration:none; color:#5d4037;'>📸 Gallery</a></li>
                </ul>
            </body>" name="kiri">

        <frame srcdoc="
            <body style='font-family:sans-serif; padding:30px; color:#5d4037;'>
                <h2 style='color:#ff8fab;'>Selamat Datang!</h2>
                <p style='line-height:1.6;'>Ini adalah area konten utama yang dipanggil menggunakan elemen Frame. Sesuai prosedur, tata letak ini dibagi berdasarkan baris dan kolom untuk memudahkan navigasi tanpa memuat ulang seluruh layar.</p>
                <div style='background:#fce4ec; padding:15px; border-radius:10px;'>
                    <b>Info:</b> Frame ini menggunakan atribut <i>srcdoc</i> agar tampilan langsung muncul dalam satu file kode saja.
                </div>
            </body>" name="kanan">
    </frameset>

    <frame srcdoc="
        <body style='background:#fce4ec; text-align:center; font-family:sans-serif; color:#ff8fab;'>
            <small>Copyright &copy; 2025 - Teknik Informatika S-1</small>
        </body>" name="bawah" noresize scrolling="no">

</frameset>

<noframes>
    <body>Browser Anda tidak mendukung Frame. Silakan perbarui browser Anda.</body>
</noframes>
</html>`, 
        pdf: "https://drive.google.com/file/d/1eSCHid4-OX-yGUuB0yY_TvqHwIiq4Qhd/view?usp=sharing",
        g: [
            { nama: "Tag Frameset", info: "Bertindak sebagai kerangka utama yang menggantikan fungsi tag body untuk membagi halaman menjadi beberapa jendela browser." },
            { nama: "Atribut Rows & Cols", info: "digunakan di dalam frameset untuk menentukan pembagian layar. Rows membagi layar secara horizontal (baris), sedangkan Cols membagi layar secara vertikal (kolom) dengan satuan pixel atau persentase." },
            { nama: "Tag Alternatif", info: "berfungsi sebagai jaring pengaman bagi browser lama yang tidak mendukung elemen Frame. Isi di dalam tag ini hanya akan muncul jika browser gagal memuat sistem frameset, sehingga website Anda tetap memiliki pesan informasi yang jelas bagi pengguna." },
            { nama: "Tag Frame", info: "Berfungsi sebagai pemanggil dokumen HTML luar menggunakan atribut src untuk mengisi setiap bagian layar yang telah dibagi oleh frameset." }
        ] 
    },
    { 
        t: "IFRAME", 
        d: "Materi IFRAME (Inline Frame) ini bertindak seperti jendela ajaib yang memungkinkan Anda menyisipkan dokumen atau konten dari situs web lain langsung ke dalam halaman web Anda sendiri tanpa harus berpindah tab. Dengan menggunakan perintah utama iframe src= URL /iframe, Anda dapat menampilkan media interaktif seperti video hingga halaman web eksternal secara real-time. Fleksibilitasnya sangat tinggi karena Anda bisa mengatur ukuran jendela tersebut menggunakan atribut width dan height dalam satuan pixel atau persen, baik melalui atribut HTML langsung maupun melalui sentuhan CSS agar tampilan lebih responsif. Selain didukung oleh hampir semua browser modern seperti Chrome dan Firefox, IFRAME juga dilengkapi dengan fitur keamanan seperti atribut sandbox untuk memberikan batasan tambahan pada konten yang dimuat.", 
        c: `<!DOCTYPE html>
<html>
<head>
    <title>Sistem iFrame Modern - Web 1</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #fff5fb; margin: 0; padding: 20px; color: #5d4037;">

    <center>
        <div style="background: linear-gradient(to right, #ff8fab, #ffb7c5); color: white; padding: 20px; border-radius: 15px; width: 85%; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
            <h1 style="margin: 0;">🌸 Interactive Workspace</h1>
            <p style="margin: 5px 0;">Materi iFrame - Teknik Informatika S-1</p>
        </div>

        <div style="margin: 25px 0;">
            <a href="home.html" target="frame_utama" style="text-decoration: none; padding: 12px 25px; background: #ff8fab; color: white; border-radius: 25px; font-weight: bold; transition: 0.3s; margin: 0 5px;">Beranda</a>
            <a href="profil.html" target="frame_utama" style="text-decoration: none; padding: 12px 25px; background: #ff8fab; color: white; border-radius: 25px; font-weight: bold; transition: 0.3s; margin: 0 5px;">Profil</a>
            <a href="galery.html" target="frame_utama" style="text-decoration: none; padding: 12px 25px; background: #ff8fab; color: white; border-radius: 25px; font-weight: bold; transition: 0.3s; margin: 0 5px;">Galeri</a>
        </div>

        <div style="background: white; padding: 10px; border-radius: 20px; width: 85%; box-shadow: 0 8px 20px rgba(0,0,0,0.05); border: 2px dashed #ff8fab;">
            <iframe 
                src="home.html" 
                name="frame_utama" 
                width="100%" 
                height="450px" 
                style="border: none; border-radius: 10px;" 
                scrolling="auto">
            </iframe>
        </div>

        <div style="margin-top: 30px; color: #ff8fab; font-size: 0.9em;">
            <hr style="width: 85%; border: 0.5px solid #fce4ec;">
            <p>&copy; 2025 Universitas Pamulang | Pemrograman Web 1</p>
        </div>
    </center>

</body>
</html>`, 
        pdf: "https://drive.google.com/file/d/1ODjZP4n1m7Q9tTBx8ovQX9173GL2hqUs/view?usp=sharing",
        g: [
            { nama: "Tag Kontainer", info: "(iframe /iframe) Merupakan struktur dasar yang berfungsi untuk menyisipkan dokumen atau web lain ke dalam halaman yang sedang aktif. Di dalamnya, Anda dapat menyertakan teks peringatan yang hanya akan tampil jika browser tidak mendukung iFrame." },
            { nama: "Atribut Sumber", info: "(src) Elemen wajib yang berisi alamat URL atau lokasi file dokumen yang akan ditampilkan di dalam bingkai iFrame." },
            { nama: "Pengatur Dimensi", info: "(width & height) Struktur untuk menentukan lebar dan tinggi jendela iFrame, baik dalam satuan piksel maupun persentase, guna memastikan tampilan konten sesuai dengan porsi layar." },
            { nama: "Identitas & Kontrol", info: "(name & frameborder) Atribut name memberikan identitas unik agar iFrame bisa menjadi target link , sedangkan frameborder menentukan muncul atau tidaknya garis pembatas di sekitar frame." }
        ] 
    }
];

const menuList = document.getElementById('menu-list');
const view = document.getElementById('content-view');

function init() {
    courses.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'nav-card';
        card.id = `nav-${i}`;
        card.innerHTML = `<div class="step-num">${i+1}</div> <div><strong>${item.t}</strong></div>`;
        card.onclick = () => render(i);
        menuList.appendChild(card);
    });
    renderHome();
}

function renderHome() {
    document.querySelectorAll('.nav-card').forEach(c => c.classList.remove('active'));
    view.style.opacity = '0';
    setTimeout(() => {
        view.innerHTML = `
            <div style="text-align: center; padding: 20px 0;">
                <span class="meeting-tag">WELCOME HOME</span>
                <h1 style="font-family: 'Playfair Display';">Pemrograman Web I</h1>
                <p style="margin-bottom: 30px;">Welcome Back! Pilih modul Pertemuan di bawah atau melalui sidebar untuk mulai belajar.</p>
                
                <div class="folder-grid">
                    ${courses.map((c, idx) => `
                        <div class="file-item" onclick="render(${idx})" style="border-style: solid; border-width: 1px;">
                            <div style="font-size:1.5rem; margin-bottom:10px;">📖</div>
                            <strong style="font-size:0.75rem;">Pertemuan ${idx + 1}</strong>
                            <div style="font-size:0.65rem; color:var(--pink-deep); margin-top:5px; line-height:1.2;">${c.t}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        view.style.opacity = '1';
        view.style.transition = '0.5s';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
}

function openPDF(file) {
    const confirmOpen = confirm("Ingin membuka file " + file + " di tab baru?");
    if(confirmOpen) window.open(file, '_blank');
}

function renderFolder() {
    document.querySelectorAll('.nav-card').forEach(c => c.classList.remove('active'));
    view.style.opacity = '0';
    setTimeout(() => {
        view.innerHTML = `
            <span class="meeting-tag">REPOSITORI</span>
            <h1 style="font-family:'Playfair Display';">📂 Folder Modul</h1>
            <p> 🌸Klik ikon di bawah untuk mengakses fail PDF Modul Kuliah!</p>
            <div class="folder-grid">
                ${courses.map((c, idx) => `
                    <div class="file-item" onclick="openPDF('${c.pdf}')">
                        <div style="font-size:3rem;">📄</div>
                        <strong style="font-size:0.8rem;">Modul Pertemuan ${idx + 1}</strong>
                        <div style="font-size:0.65rem; color:var(--pink-deep); margin-top:5px;">🎀Sweet Lesson!</div>
                    </div>
                `).join('')}
            </div>
        `;
        view.style.opacity = '1';
    }, 200);
}

function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Copied! ✓";
        btn.style.background = "#4CAF50";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "rgba(255, 255, 255, 0.1)";
        }, 2000);
    });
}

function render(i) {
    document.querySelectorAll('.nav-card').forEach(c => c.classList.remove('active'));
    const activeCard = document.getElementById(`nav-${i}`);
    if (activeCard) activeCard.classList.add('active');

    const data = courses[i];
    const isFirst = i === 0;
    const isLast = i === courses.length - 1;

    view.style.opacity = '0';
    setTimeout(() => {
        view.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="meeting-tag">MEETING ${i+1}</span>
            </div>

            <div style="text-align: center; margin-top: 20px;">
                <h1 style="font-family:'Playfair Display'; margin-bottom: 10px;">${data.t}</h1>
                <p class="lesson-desc">${data.d}</p>
            </div>

            <div class="code-box">
                <pre id="code-content"></pre>
                <button class="copy-btn" id="btn-copy">Copy Code</button>
            </div>

            <div style="background:var(--pink-light); padding:15px; border-radius:15px; margin-bottom:20px; border:1px solid var(--pink-soft); text-align: center;">
                <p style="margin:0; font-size:0.9rem;">
                    <b>📂 Akses Modul :</b> 
                    <a href="javascript:void(0)" onclick="openPDF('${data.pdf}')" style="color:var(--pink-deep); text-decoration:none; font-weight:bold;">
                        Start Learning! ✨
                    </a>
                </p>
            </div>

            <div class="goal-container">
                ${data.g.map(item => `
                    <div class="goal-card">
                        <strong>🌸 ${item.nama}</strong>
                        <p style="font-size:0.8rem">${item.info}</p>
                    </div>
                `).join('')}
            </div>
            
            <div class="btn-nav-container">
                <div>
                    ${!isFirst ? `<button class="btn-nav btn-back" onclick="render(${i - 1})">⇠ Back</button>` : ''}
                </div>
                <div>
                    ${!isLast ? `<button class="btn-nav btn-next" onclick="render(${i + 1})">Next➔</button>` : `<button class="btn-nav btn-next" onclick="render(0)" style="background: #f8539a; color:white;">Restart ↺</button>`}
                </div>
            </div>
        `;

        document.getElementById('code-content').textContent = data.c;
        document.getElementById('btn-copy').onclick = function() { copyToClipboard(data.c, this); };

        view.style.opacity = '1';
        view.style.transition = '0.5s';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
}

init();