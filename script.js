 // DATABASE KOMIK//
var dataKomik = [
    { 
        kode: "K001", 
        judul: "One Piece", 
        penerbit: "Shueisha", 
        pencetus: "Eiichiro Oda", 
        stok: 8 },
    { 
        kode: "K002", 
        judul: "Naruto", 
        penerbit: "Shueisha", 
        pencetus: "Masashi Kishimoto", 
        stok: 6 },
    { 
        kode: "K003", 
        judul: "Dragon Ball", 
        penerbit: "Shueisha", 
        pencetus: "Akira Toriyama", 
        stok: 5 },
    { 
        kode: "K004", 
        judul: "Attack on Titan", 
        penerbit: "Kodansha", 
        pencetus: "Hajime Isayama", 
        stok: 7 },
    { 
        kode: "K005", 
        judul: "Death Note", 
        penerbit: "Shueisha", 
        pencetus: "Tsugumi Ohba", 
        stok: 4 },
    { 
        kode: "K006", 
        judul: "My Hero Academia", 
        penerbit: "Shueisha", 
        pencetus: "Kohei Horikoshi", 
        stok: 9 },
    { 
        kode: "K007", 
        judul: "Demon Slayer", 
        penerbit: "Shueisha", 
        pencetus: "Koyoharu Gotouge", 
        stok: 10 },
    { 
        kode: "K008", 
        judul: "Fullmetal Alchemist", 
        penerbit: "Square Enix", 
        pencetus: "Hiromu Arakawa", 
        stok: 5 },
    { 
        kode: "K009", 
        judul: "Tokyo Revengers", 
        penerbit: "Kodansha", 
        pencetus: "Ken Wakui", 
        stok: 6 },
    { 
        kode: "K010",
        judul: "Bleach", 
        penerbit: "Shueisha", 
        pencetus: "Tite Kubo", 
        stok: 4 },
    { 
        kode: "K011", 
        judul: "Hunter x Hunter", 
        penerbit: "Shueisha", 
        pencetus: "Yoshihiro Togashi", 
        stok: 3 },
    { 
        kode: "K012", 
        judul: "Jujutsu Kaisen", 
        penerbit: "Shueisha", 
        pencetus: "Gege Akutami", 
        stok: 8 },
    { 
        kode: "K013", 
        judul: "Spy x Family", 
        penerbit: "Shueisha", 
        pencetus: "Tatsuya Endo", 
        stok: 7 },
    { 
        kode: "K014", 
        judul: "Haikyuu!!", 
        penerbit: "Shueisha",
        pencetus: "Haruichi Furudate", 
        stok: 5 },
    { 
        kode: "K015", 
        judul: "Chainsaw Man", 
        penerbit: "Shueisha", 
        pencetus: "Tatsuki Fujimoto", 
        stok: 6 }
];

// SETUP MINIMUM DATE (Prevent Past Dates)//
function setupTanggalMin() {
    var inputTgl = document.getElementById('tanggal');
    if (!inputTgl) return;

    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();

    // Set minimum date to today
    inputTgl.setAttribute("min", yyyy + '-' + mm + '-' + dd);
}


//LOGIN HANDLER//
const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        // Validate credentials
        if (user === "cella" && pass === "2026") {
            alert("✅ Login Berhasil! Selamat datang, " + user + "!");
            window.location.href = "beranda.html";
        } else {
            alert("❌ Username atau Password salah!\nGunakan: cella / 2026");
        }
    });
}


// RENDER COMIC TABLE// 
function renderTabelKomik() {
    const tabel = document.getElementById('tabel-komik');
    if (!tabel) return;

    tabel.innerHTML = "";
    
    dataKomik.forEach(komik => {
        let row = document.createElement('tr');
        
        // Stock badge (green if available, red if empty)
        let badgeStok = komik.stok > 0 
            ? `<span class="badge bg-success">${komik.stok}</span>` 
            : `<span class="badge bg-danger">Habis</span>`;
        
        // Disable button if out of stock
        let btnDisable = komik.stok > 0 ? "" : "disabled";

        row.innerHTML = `
            <td>${komik.kode}</td>
            <td class="fw-bold">${komik.judul}</td>
            <td>${komik.penerbit}</td>
            <td>${komik.pencetus}</td>
            <td class="text-center">${badgeStok}</td>
            <td class="text-center">
                <button 
                    class="btn btn-sm btn-outline-primary" 
                    onclick="pilihKomik('${komik.judul}', '${komik.penerbit}', '${komik.pencetus}')" 
                    ${btnDisable}>
                    Pilih
                </button>
            </td>
        `;
        
        tabel.appendChild(row);
    });
}


// SELECT COMIC (Auto-fill Form)

function pilihKomik(judul, penerbit, pencetus) {
    document.getElementById('judul').value = judul;
    document.getElementById('penerbit').value = penerbit;
    document.getElementById('pencetus').value = pencetus;
    
    // Focus on name input for better UX
    document.getElementById('nama').focus();
}

function tambahTransaksi() {
    // Get form values
    const nama = document.getElementById('nama').value.trim();
    const judul = document.getElementById('judul').value;
    const penerbit = document.getElementById('penerbit').value;
    const pencetus = document.getElementById('pencetus').value;
    const jumlah = parseInt(document.getElementById('jumlah').value);
    const tanggalInput = document.getElementById('tanggal').value;

    // VALIDATION 1: Check if all fields are filled
    if (!nama || !judul || !jumlah || !tanggalInput) {
        alert("⚠️ Semua field wajib diisi!");
        return;
    }

    // VALIDATION 2: Check if date is not in the past
    const tglPinjam = new Date(tanggalInput);
    const tglSekarang = new Date();
    tglSekarang.setHours(0, 0, 0, 0);

    if (tglPinjam < tglSekarang) {
        alert("❌ Tidak bisa memilih tanggal masa lalu!\nMinimal peminjaman adalah hari ini.");
        return;
    }

    // VALIDATION 3
    const komik = dataKomik.find(k => k.judul === judul);
    if (komik) {
        if (komik.stok < jumlah) {
            alert("❌ Stok tidak mencukupi! Stok tersedia: " + komik.stok);
            return;
        }
        
       
        komik.stok -= jumlah;
    }

    // Calculate return 
    const tglKembali = new Date(tglPinjam);
    tglKembali.setDate(tglKembali.getDate() + 7);

    //transaction history
    const tabelRiwayat = document.getElementById('tabelRiwayat');
    
    //"no data" 
    if (tabelRiwayat.innerText.includes("Belum ada riwayat")) {
        tabelRiwayat.innerHTML = "";
    }

    const row = tabelRiwayat.insertRow(0);
    row.innerHTML = `
        <td class="fw-bold">${nama}</td>
        <td>${judul}</td>
        <td class="text-center"><span class="badge bg-info">${jumlah}</span></td>
        <td>${pencetus}</td>
        <td>${formatTanggal(tglPinjam)}</td>
        <td class="text-danger fw-bold">${formatTanggal(tglKembali)}</td>
    `;

    // refresh table
    renderTabelKomik();
    document.getElementById('formTransaksi').reset();
    setupTanggalMin();
    
    
    alert(
        "✅ Peminjaman berhasil!\n" +
        "Nama: " + nama + "\n" +
        "Komik: " + judul + "\n" +
        "Jatuh Tempo: " + formatTanggal(tglKembali)
    );
}


// FORMAT DATE 
function formatTanggal(tgl) {
    return tgl.toLocaleDateString('id-ID', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
    });
}


window.onload = function() {
    renderTabelKomik();
    setupTanggalMin();
};