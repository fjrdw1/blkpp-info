let timerDiam = null;

function perbaruiWaktu() {
    const sekarang = new Date();
    document.getElementById('jamDigital').innerText = sekarang.toLocaleTimeString('id-ID');
    document.getElementById('tanggalHariIni').innerText = sekarang.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

setInterval(perbaruiWaktu, 1000);
perbaruiWaktu();

function setStatusPutar(aktif) {
    const btnPutar = document.getElementById('btnPutar');
    if (btnPutar) {
        btnPutar.classList.toggle('aktif', aktif);
        btnPutar.innerText = aktif ? 'Putar: Aktif' : 'Putar: Mati';
    }
}

function muatDaftarGedung() {
    const wadahTombol = document.getElementById('barisGedung');
    const viewer = document.getElementById('viewerGedung');
    const kotakKosong = document.getElementById('kotakKosong3d');
    const label = document.getElementById('namaGedungAktif');

    if (typeof daftarGedung === 'undefined' || !Array.isArray(daftarGedung) || daftarGedung.length === 0) {
        if (wadahTombol) wadahTombol.style.display = 'none';
        if (viewer) viewer.style.display = 'none';
        if (kotakKosong) kotakKosong.style.display = 'flex';
        if (label) label.innerText = '';
        return;
    }

    daftarGedung.forEach((gedung, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-gedung' + (index === 0 ? ' aktif' : '');
        btn.setAttribute('data-url', gedung.url);
        btn.setAttribute('data-nama', gedung.nama);
        btn.innerText = gedung.nama;
        btn.addEventListener('click', function () {
            pilihGedung(this, true);
        });
        wadahTombol.appendChild(btn);
    });

    const pertama = daftarGedung[0];
    if (label) label.innerText = ' - ' + pertama.nama;
    if (viewer) viewer.setAttribute('src', pertama.url);
}

function bukaTab(idTab, tombol, dariUser = true) {
    document.querySelectorAll('.konten-tab').forEach(tab => tab.classList.remove('aktif'));
    document.querySelectorAll('.btn-tab').forEach(btn => btn.classList.remove('aktif'));

    document.getElementById(idTab).classList.add('aktif');
    tombol.classList.add('aktif');
    if (dariUser) resetTimerDiam();
}

function pilihGedung(tombol, dariUser = true) {
    document.querySelectorAll('.btn-gedung').forEach(btn => btn.classList.remove('aktif'));
    tombol.classList.add('aktif');

    const url = tombol.getAttribute('data-url');
    const nama = tombol.getAttribute('data-nama');
    const label = document.getElementById('namaGedungAktif');
    if (label) label.innerText = ' - ' + nama;

    const viewer = document.getElementById('viewerGedung');
    if (!viewer) return;

    if (viewer.getAttribute('src') !== url) {
        viewer.setAttribute('src', url);
    }

    viewer.cameraOrbit = '35deg 70deg auto';
    viewer.autoRotate = true;
    setStatusPutar(true);

    document.querySelectorAll('.btn-sudut').forEach(btn => btn.classList.remove('aktif'));
    const btnAwal = document.getElementById('btnSudutAwal');
    if (btnAwal) btnAwal.classList.add('aktif');

    if (dariUser) resetTimerDiam();
}

function aturSudut(orbit, tombol) {
    document.querySelectorAll('.btn-sudut').forEach(btn => btn.classList.remove('aktif'));
    tombol.classList.add('aktif');

    const viewer = document.getElementById('viewerGedung');
    if (!viewer) return;

    viewer.autoRotate = false;
    viewer.cameraOrbit = orbit;
    setStatusPutar(false);
    resetTimerDiam();
}

function geserKamera(arah) {
    const viewer = document.getElementById('viewerGedung');
    if (!viewer || typeof viewer.getCameraOrbit !== 'function') return;

    const orbit = viewer.getCameraOrbit();
    const langkahHorizontal = 0.35;
    const langkahVertikal = 0.25;
    let theta = orbit.theta;
    let phi = orbit.phi;

    if (arah === 'kiri') {
        theta = theta - langkahHorizontal;
    } else if (arah === 'kanan') {
        theta = theta + langkahHorizontal;
    } else if (arah === 'atas') {
        phi = Math.max(0.15, phi - langkahVertikal);
    } else if (arah === 'bawah') {
        phi = Math.min(1.65, phi + langkahVertikal);
    }

    viewer.autoRotate = false;
    viewer.cameraOrbit = theta + 'rad ' + phi + 'rad ' + orbit.radius + 'm';
    setStatusPutar(false);
    document.querySelectorAll('.btn-sudut').forEach(btn => btn.classList.remove('aktif'));
    resetTimerDiam();
}

function togglePutarOtomatis() {
    const viewer = document.getElementById('viewerGedung');
    if (!viewer) return;

    viewer.autoRotate = !viewer.autoRotate;
    setStatusPutar(viewer.autoRotate);
    resetTimerDiam();
}

function kembaliKeAwal() {
    const tabAwal = document.getElementById('btnTabProfil');
    if (tabAwal) bukaTab('tabProfil', tabAwal, false);

    const gedungPertama = document.querySelector('.btn-gedung');
    if (gedungPertama) pilihGedung(gedungPertama, false);
}

function resetTimerDiam() {
    clearTimeout(timerDiam);
    timerDiam = setTimeout(kembaliKeAwal, 60000);
}

['click', 'touchstart', 'pointerdown'].forEach(eventName => {
    document.addEventListener(eventName, resetTimerDiam, { passive: true });
});
const daftarKejuruan = [
    {
        nama: "Practical Office Advance",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Service Sepeda Motor Injeksi",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Teknisi AC Residential",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Teknisi Audio Video",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Pemasangan Instalasi Otomasi Listrik Industri",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Pengoperasian dan Pemeliharaan Mesin Bubut",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Pengelasan",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Penjahitan",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Tata Rias Kecantikan",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Roti dan Kue",
        durasi: "-",
        peserta: "-"
    },
    {
        nama: "Barista",
        durasi: "-",
        peserta: "-"
    }
];

function muatDaftarKejuruan() {
    const tbody = document.getElementById("isiTabelKejuruan");
    if (!tbody) return;

    tbody.innerHTML = "";

    for (let i = 0; i < daftarKejuruan.length; i++) {
        const item = daftarKejuruan[i];
        const tr = document.createElement("tr");

        const tdNama = document.createElement("td");
        tdNama.textContent = item.nama;

        const tdDurasi = document.createElement("td");
        tdDurasi.textContent = item.durasi;

        const tdPeserta = document.createElement("td");
        tdPeserta.textContent = item.peserta;

        tr.appendChild(tdNama);
        tr.appendChild(tdDurasi);
        tr.appendChild(tdPeserta);
        tbody.appendChild(tr);
    }
}

muatDaftarGedung();
muatDaftarKejuruan();
resetTimerDiam();