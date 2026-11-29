// 1. FUNGSI PINDAH HALAMAN SIDEBAR (Global Scope)
function bukaHalaman(idTarget) {
    const semuaHalaman = document.querySelectorAll(".bagian-halaman");
    const semuaTombolMenu = document.querySelectorAll(".tombol-menu");

    semuaHalaman.forEach(function (halaman) {
        halaman.classList.add("sembunyi");
    });

    semuaTombolMenu.forEach(function (btn) {
        btn.classList.remove("aktif");
        if (btn.getAttribute("data-target") === idTarget) {
            btn.classList.add("aktif");
        }
    });

    const targetEl = document.getElementById(idTarget);
    if (targetEl) {
        targetEl.classList.remove("sembunyi");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // --- 2. LOGOUT KELUAR KE HALAMAN LOGIN ---
    const tombolKeluar = document.getElementById("tombolKeluar");
    if (tombolKeluar) {
        tombolKeluar.addEventListener("click", function () {
            const yakin = confirm("Keluar dari panel admin dan kembali ke halaman Login?");
            if (yakin) {
                window.location.href = "../Login/Login.html";
            }
        });
    }

    // --- 3. LOGIKA DIAGRAM GARIS PENJUALAN ---
    const dataGrafik = {
        mingguan: {
            labelInfo: "Menampilkan data penjualan 7 hari terakhir (Oktober 2026)",
            sumbuX: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
            nilai: [45, 60, 35, 80, 70, 95, 65]
        },
        bulanan: {
            labelInfo: "Menampilkan data penjualan per minggu (Bulan Oktober 2026)",
            sumbuX: ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"],
            nilai: [210, 340, 280, 450]
        },
        tahunan: {
            labelInfo: "Menampilkan data penjualan per bulan (Tahun 2026)",
            sumbuX: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"],
            nilai: [60, 75, 50, 90, 85, 110, 130, 120, 145, 160, 150, 180]
        }
    };

    window.gantiFilterGrafik = function(tipe, tombolEl) {
        const tombolSemua = document.querySelectorAll(".tombol-filter-grafik");
        tombolSemua.forEach(b => b.classList.remove("aktif"));
        tombolEl.classList.add("aktif");
        renderDiagramGaris(tipe);
    };

    function renderDiagramGaris(tipe) {
        const dataset = dataGrafik[tipe];
        const infoLabel = document.getElementById("infoLabelGrafik");
        const containerLabelX = document.getElementById("labelSumbuX");
        const pathGaris = document.getElementById("jalurGaris");
        const grupTitik = document.getElementById("titikKoordinatGrafik");

        if (!infoLabel || !pathGaris) return;

        infoLabel.textContent = dataset.labelInfo;
        containerLabelX.innerHTML = "";
        dataset.sumbuX.forEach(lbl => {
            containerLabelX.innerHTML += `<span>${lbl}</span>`;
        });

        const nilaiData = dataset.nilai;
        const maxNilai = Math.max(...nilaiData) * 1.2;
        const lebarSvg = 600;
        const tinggiSvg = 180;

        const titikKoordinat = nilaiData.map((val, idx) => {
            const x = (idx / (nilaiData.length - 1)) * lebarSvg;
            const y = tinggiSvg - (val / maxNilai) * tinggiSvg + 20;
            return { x, y, val };
        });

        let jalurSvg = `M ${titikKoordinat[0].x} ${titikKoordinat[0].y}`;
        for (let i = 1; i < titikKoordinat.length; i++) {
            jalurSvg += ` L ${titikKoordinat[i].x} ${titikKoordinat[i].y}`;
        }

        pathGaris.setAttribute("d", jalurSvg);
        grupTitik.innerHTML = "";

        titikKoordinat.forEach(titik => {
            grupTitik.innerHTML += `
                <circle class="titik-titik-grafik" cx="${titik.x}" cy="${titik.y}" r="4.5" title="Nilai: ${titik.val}" />
            `;
        });
    }

    renderDiagramGaris('mingguan');

    // --- 4. GLOBAL SEARCH BAR DI DASHBOARD UTAMA ---
    const inputCariGlobal = document.getElementById("inputCariGlobal");
    const kotakHasilCari = document.getElementById("hasilPencarianGlobal");
    const daftarHasilCari = document.getElementById("daftarHasilPencarian");

    if (inputCariGlobal) {
        inputCariGlobal.addEventListener("input", function() {
            const keyword = this.value.toLowerCase().trim();
            if (keyword === "") {
                kotakHasilCari.classList.add("sembunyi");
                daftarHasilCari.innerHTML = "";
                return;
            }

            const databaseGlobal = [
                { tipe: "Menu", nama: "Kelola Data Produk", target: "halaman-produk" },
                { tipe: "Menu", nama: "Kelola Pesanan Masuk", target: "halaman-pesanan" },
                { tipe: "Menu", nama: "Kelola Data Pengguna", target: "halaman-pengguna" },
                { tipe: "Statistik", nama: "Total Pendapatan (Rp 124.500.000)", target: "halaman-utama" },
                { tipe: "Produk", nama: "Kemeja Flanel Slim Fit", target: "halaman-produk" },
                { tipe: "Produk", nama: "Kaos Polos Cotton Combed 30s", target: "halaman-produk" },
                { tipe: "Produk", nama: "Celana Chino Stretch Black", target: "halaman-produk" },
                { tipe: "Pesanan", nama: "#ORD-9912 - Ahmad Fauzi", target: "halaman-pesanan" },
                { tipe: "Pesanan", nama: "#ORD-9911 - Siti Aminah", target: "halaman-pesanan" },
                { tipe: "Pengguna", nama: "Dewi Lestari (Member)", target: "halaman-pengguna" },
                { tipe: "Pengguna", nama: "Rian Hidayat (Admin Toko)", target: "halaman-pengguna" }
            ];

            const hasil = databaseGlobal.filter(item => item.nama.toLowerCase().includes(keyword));
            daftarHasilCari.innerHTML = "";

            if (hasil.length === 0) {
                daftarHasilCari.innerHTML = `<span style="font-size: 12px; color: #64748b; padding: 6px;">Tidak ditemukan hasil untuk "${keyword}"</span>`;
            } else {
                hasil.forEach(res => {
                    daftarHasilCari.innerHTML += `
                        <div class="item-hasil-cari">
                            <div><strong>[${res.tipe}]</strong> ${res.nama}</div>
                            <button type="button" class="tombol-kecil" onclick="bukaHalaman('${res.target}')">Buka</button>
                        </div>
                    `;
                });
            }

            kotakHasilCari.classList.remove("sembunyi");
        });
    }

    // --- 5. DATA PRODUK (DENGAN DUKUNGAN FOTO FILE) ---
    const dataProduk = [
        { nama: "Kemeja Flanel Slim Fit", kategori: "Kemeja", harga: "Rp 145.000", stok: 45, status: "Tersedia", waktu: "hari", histori: "Terjual 12 pcs hari ini. Stok masuk +50 pcs.", foto: "" },
        { nama: "Kaos Polos Cotton Combed 30s", kategori: "Kaos", harga: "Rp 85.000", stok: 120, status: "Tersedia", waktu: "minggu", histori: "Terjual 45 pcs minggu ini. Restock stabil.", foto: "" },
        { nama: "Celana Chino Stretch Black", kategori: "Celana", harga: "Rp 175.000", stok: 30, status: "Tersedia", waktu: "bulan", histori: "Terjual 110 pcs bulan ini. Produk terlaris.", foto: "" },
        { nama: "Jaket Bomber Casual Navy", kategori: "Jaket", harga: "Rp 225.000", stok: 15, status: "Tersedia", waktu: "hari", histori: "Baru ditambahkan ke katalog hari ini.", foto: "" },
        { nama: "Hoodie Fleece Oversize Grey", kategori: "Hoodie", harga: "Rp 195.000", stok: 8, status: "Menipis", waktu: "minggu", histori: "Stok menipis, sisa 8 pcs minggu ini.", foto: "" },
        { nama: "Kaos Polo Stripe Classic", kategori: "Kaos", harga: "Rp 95.000", stok: 50, status: "Tersedia", waktu: "bulan", histori: "Terjual 30 pcs bulan ini.", foto: "" }
    ];

    let halProduk = 1;
    const limitProduk = 4;
    let totalDataProdukFilter = dataProduk.length;

    function renderProduk() {
        const tbody = document.getElementById("tabelProdukBody");
        const info = document.getElementById("infoPaginationProduk");
        const teksHal = document.getElementById("teksHalamanProduk");
        const inputCari = document.querySelector("#halaman-produk .kotak-cari-tabel input");
        const selectFilterKat = document.getElementById("filterKategoriProduk");
        const selectFilterWaktu = document.getElementById("filterWaktuProduk");
        
        if (!tbody) return;

        const keyword = inputCari ? inputCari.value.toLowerCase() : "";
        const kategoriPilih = selectFilterKat ? selectFilterKat.value : "Semua Kategori";
        const waktuPilih = selectFilterWaktu ? selectFilterWaktu.value : "semua";

        const dataFilter = dataProduk.filter(item => {
            const cocokNama = item.nama.toLowerCase().includes(keyword);
            const cocokKategori = (kategoriPilih === "Semua Kategori" || item.kategori === kategoriPilih);
            const cocokWaktu = (waktuPilih === "semua" || item.waktu === waktuPilih);
            return cocokNama && cocokKategori && cocokWaktu;
        });

        totalDataProdukFilter = dataFilter.length;
        tbody.innerHTML = "";
        
        const mulai = (halProduk - 1) * limitProduk;
        const selesai = mulai + limitProduk;
        const sliceData = dataFilter.slice(mulai, selesai);

        if (sliceData.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b; padding: 20px;">Tidak ada produk yang ditemukan.</td></tr>`;
            if (info) info.textContent = `Menampilkan 0 dari total ${dataProduk.length} produk`;
            if (teksHal) teksHal.textContent = 1;
            return;
        }

        sliceData.forEach((item, idx) => {
            const indexAsli = dataProduk.indexOf(item);
            const no = mulai + idx + 1;
            
            let isiFotoHTML = `<span class="iconify" data-icon="mdi:image-outline" data-width="20"></span>`;
            if (item.foto) {
                isiFotoHTML = `<img src="${item.foto}" alt="Foto Produk">`;
            }

            tbody.innerHTML += `
                <tr class="baris-data">
                    <td style="font-weight: 600; color: #64748b;">${no}</td>
                    <td>
                        <div class="kotak-foto-tabel">
                            ${isiFotoHTML}
                        </div>
                    </td>
                    <td>
                        <div style="font-weight: 600; color: #0f172a;">${item.nama}</div>
                        <span class="sub-teks">SKU-PRD-${no}00</span>
                    </td>
                    <td>${item.kategori}</td>
                    <td>${item.harga}</td>
                    <td>${item.stok} Pcs</td>
                    <td><span class="badge-status">${item.status}</span></td>
                    <td class="rata-kanan">
                        <button type="button" class="tombol-kecil" onclick="bukaModalEditProduk(${indexAsli})">Edit</button>
                    </td>
                    <div class="tooltip-histori">
                        <strong>Histori Aktivitas Produk</strong>
                        ${item.histori}
                    </div>
                </tr>
            `;
        });

        if (info) info.textContent = `Menampilkan ${mulai + 1}-${Math.min(selesai, dataFilter.length)} dari total ${dataFilter.length} produk`;
        if (teksHal) teksHal.textContent = halProduk;
    }

    const inputCariProduk = document.querySelector("#halaman-produk .kotak-cari-tabel input");
    if (inputCariProduk) {
        inputCariProduk.addEventListener("input", function() { halProduk = 1; renderProduk(); });
    }
    const selectFilterKategori = document.getElementById("filterKategoriProduk");
    if (selectFilterKategori) {
        selectFilterKategori.addEventListener("change", function() { halProduk = 1; renderProduk(); });
    }
    const selectFilterWaktuProduk = document.getElementById("filterWaktuProduk");
    if (selectFilterWaktuProduk) {
        selectFilterWaktuProduk.addEventListener("change", function() { halProduk = 1; renderProduk(); });
    }

    window.halamanBerikutnyaProduk = function() {
        if (halProduk * limitProduk < totalDataProdukFilter) { halProduk++; renderProduk(); }
    };
    window.halamanSebelumnyaProduk = function() {
        if (halProduk > 1) { halProduk--; renderProduk(); }
    };

    renderProduk();

    // --- 6. LOGIKA MODAL EDIT & TAMBAH PRODUK (DENGAN PEMBACAAN FILE FOTO) ---
    const modalEditProduk = document.getElementById("modalEditProduk");
    const tutupModalEditBtn = document.getElementById("tutupModalEditBtn");
    const batalEditBtn = document.getElementById("batalEditBtn");
    const formEditProduk = document.getElementById("formEditProduk");

    window.bukaModalEditProduk = function(index) {
        const produk = dataProduk[index];
        if (!produk || !modalEditProduk) return;

        document.getElementById("editIndexProduk").value = index;
        document.getElementById("editNamaProduk").value = produk.nama;
        document.getElementById("editKategoriProduk").value = produk.kategori;
        document.getElementById("editHargaProduk").value = produk.harga;
        document.getElementById("editStokProduk").value = produk.stok;
        document.getElementById("editFotoProduk").value = ""; // Reset input file

        modalEditProduk.classList.remove("sembunyi");
    };

    function tutupModalEdit() {
        if (modalEditProduk) modalEditProduk.classList.add("sembunyi");
    }

    if (tutupModalEditBtn) tutupModalEditBtn.addEventListener("click", tutupModalEdit);
    if (batalEditBtn) batalEditBtn.addEventListener("click", tutupModalEdit);

    if (formEditProduk) {
        formEditProduk.addEventListener("submit", function (e) {
            e.preventDefault();
            const index = document.getElementById("editIndexProduk").value;
            const inputFile = document.getElementById("editFotoProduk");

            dataProduk[index].nama = document.getElementById("editNamaProduk").value;
            dataProduk[index].kategori = document.getElementById("editKategoriProduk").value;
            dataProduk[index].harga = document.getElementById("editHargaProduk").value;
            dataProduk[index].stok = parseInt(document.getElementById("editStokProduk").value);
            dataProduk[index].status = dataProduk[index].stok > 0 ? "Tersedia" : "Habis";

            if (inputFile.files && inputFile.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    dataProduk[index].foto = e.target.result;
                    renderProduk();
                    tutupModalEdit();
                    alert("Data produk dan foto berhasil diperbarui!");
                };
                reader.readAsDataURL(inputFile.files[0]);
            } else {
                renderProduk();
                tutupModalEdit();
                alert("Data produk berhasil diperbarui!");
            }
        });
    }

    const tombolTambahProduk = document.querySelector("#halaman-produk .tombol-utama-gelap");
    const modalTambahProduk = document.getElementById("modalTambahProduk");
    const tutupModalProdukBtn = document.getElementById("tutupModalProdukBtn");
    const batalProdukBtn = document.getElementById("batalProdukBtn");
    const formTambahProduk = document.getElementById("formTambahProduk");

    if (tombolTambahProduk && modalTambahProduk) {
        tombolTambahProduk.addEventListener("click", function () {
            modalTambahProduk.classList.remove("sembunyi");
        });
    }

    function tutupModalProduk() {
        if (modalTambahProduk) {
            modalTambahProduk.classList.add("sembunyi");
            if (formTambahProduk) formTambahProduk.reset();
        }
    }

    if (tutupModalProdukBtn) tutupModalProdukBtn.addEventListener("click", tutupModalProduk);
    if (batalProdukBtn) batalProdukBtn.addEventListener("click", tutupModalProduk);

    if (formTambahProduk) {
        formTambahProduk.addEventListener("submit", function (e) {
            e.preventDefault();
            const nama = document.getElementById("inputNamaProduk").value;
            const kategori = document.getElementById("inputKategoriProduk").value;
            const harga = document.getElementById("inputHargaProduk").value;
            const stok = parseInt(document.getElementById("inputStokProduk").value);
            const status = stok > 0 ? "Tersedia" : "Habis";
            const inputFile = document.getElementById("inputFotoProduk");

            function simpanDataBaru(urlFoto = "") {
                dataProduk.unshift({
                    nama: nama,
                    kategori: kategori,
                    harga: harga.startsWith("Rp") ? harga : "Rp " + harga,
                    stok: stok,
                    status: status,
                    waktu: "hari",
                    histori: "Produk baru ditambahkan hari ini.",
                    foto: urlFoto
                });

                renderProduk();
                tutupModalProduk();
                alert(`Produk "${nama}" berhasil ditambahkan!`);
            }

            if (inputFile.files && inputFile.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    simpanDataBaru(e.target.result);
                };
                reader.readAsDataURL(inputFile.files[0]);
            } else {
                simpanDataBaru("");
            }
        });
    }

    // --- 7. DATA PESANAN ---
    const dataPesanan = [
        { id: "#ORD-9912", nama: "Ahmad Fauzi", produk: "Kemeja Flanel (L)", total: "Rp 145.000", status: "Disortir", waktu: "hari", histori: "Pesanan masuk hari ini pukul 10:15 WIB. Pembayaran terverifikasi.", foto: "" },
        { id: "#ORD-9911", nama: "Siti Aminah", produk: "Kaos Polos (M)", total: "Rp 85.000", status: "Selesai", waktu: "minggu", histori: "Pesanan minggu ini. Dikirim via JNE Reguler, diterima pembeli.", foto: "" },
        { id: "#ORD-9910", nama: "Budi Santoso", produk: "Celana Chino (32)", total: "Rp 175.000", status: "Dikemas", waktu: "hari", histori: "Sedang dikemas oleh tim gudang hari ini.", foto: "" },
        { id: "#ORD-9909", nama: "Rian Hidayat", produk: "Jaket Bomber (XL)", total: "Rp 225.000", status: "Dikirim", waktu: "minggu", histori: "Dalam perjalanan kurir minggu ini.", foto: "" },
        { id: "#ORD-9908", nama: "Dewi Lestari", produk: "Hoodie Grey (M)", total: "Rp 195.000", status: "Selesai", waktu: "bulan", histori: "Pesanan sukses bulan ini.", foto: "" }
    ];

    let halPesanan = 1;
    const limitPesanan = 3;
    let statusFilterAktif = "Semua Pesanan";
    let totalDataPesananFilter = dataPesanan.length;

    const tahapanStatus = ["Disortir", "Dikemas", "Dikirim", "Selesai"];

    function renderPesanan() {
        const tbody = document.getElementById("tabelPesananBody");
        const info = document.getElementById("infoPaginationPesanan");
        const teksHal = document.getElementById("teksHalamanPesanan");
        const filterWaktuPesanan = document.getElementById("filterWaktuPesanan");
        if (!tbody) return;

        const waktuPilih = filterWaktuPesanan ? filterWaktuPesanan.value : "semua";

        const dataFilter = dataPesanan.filter(item => {
            const cocokStatus = (statusFilterAktif === "Semua Pesanan" || item.status === statusFilterAktif);
            const cocokWaktu = (waktuPilih === "semua" || item.waktu === waktuPilih);
            return cocokStatus && cocokWaktu;
        });

        totalDataPesananFilter = dataFilter.length;
        tbody.innerHTML = "";
        
        const mulai = (halPesanan - 1) * limitPesanan;
        const selesai = mulai + limitPesanan;
        const sliceData = dataFilter.slice(mulai, selesai);

        if (sliceData.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b; padding: 20px;">Tidak ada pesanan dengan filter ini.</td></tr>`;
            if (info) info.textContent = `Menampilkan 0 dari total ${dataPesanan.length} pesanan`;
            if (teksHal) teksHal.textContent = 1;
            updateBadgeTabPesanan();
            return;
        }

        sliceData.forEach((item, idx) => {
            const no = (halPesanan - 1) * limitPesanan + idx + 1;
            const indexAsli = dataPesanan.indexOf(item);
            const dataString = JSON.stringify(item).replace(/"/g, '&quot;');

            let warnaBadge = "#d97706";
            if (item.status === "Dikirim") warnaBadge = "#0284c7";
            if (item.status === "Selesai") warnaBadge = "#16a34a";

            let tombolAksiHTML = "";
            if (item.status === "Selesai") {
                tombolAksiHTML = `
                    <button type="button" class="tombol-kecil" onclick="tampilkanDetailPesanan(${dataString})">Detail</button>
                `;
            } else {
                tombolAksiHTML = `
                    <button type="button" class="tombol-kecil" style="background-color: #f8fafc; border-color: #cbd5e1; color: ${warnaBadge}; font-weight: 600;" onclick="naikProgresPesanan(${indexAsli})" title="Klik untuk lanjut ke tahap berikutnya">
                        ${item.status} ↺
                    </button>
                `;
            }

            tbody.innerHTML += `
                <tr class="baris-data">
                    <td style="font-weight: 600; color: #64748b;">${no}</td>
                    <td>
                        <div class="kotak-foto-tabel">
                            <span class="iconify" data-icon="mdi:image-outline" data-width="20"></span>
                        </div>
                    </td>
                    <td style="font-weight: 600; color: #0f172a;">${item.id}</td>
                    <td>${item.nama}</td>
                    <td>${item.produk}</td>
                    <td>${item.total}</td>
                    <td><span class="badge-status" style="color: ${warnaBadge};">${item.status}</span></td>
                    <td class="rata-kanan">
                        ${tombolAksiHTML}
                    </td>
                    <div class="tooltip-histori">
                        <strong>Histori Status Pesanan</strong>
                        ${item.histori}
                    </div>
                </tr>
            `;
        });

        if (info) info.textContent = `Menampilkan ${mulai + 1}-${Math.min(selesai, dataFilter.length)} dari total ${dataFilter.length} pesanan`;
        if (teksHal) teksHal.textContent = halPesanan;
        updateBadgeTabPesanan();
    }

    const selectFilterWaktuPesanan = document.getElementById("filterWaktuPesanan");
    if (selectFilterWaktuPesanan) {
        selectFilterWaktuPesanan.addEventListener("change", function() { halPesanan = 1; renderPesanan(); });
    }

    window.naikProgresPesanan = function(indexAsli) {
        const item = dataPesanan[indexAsli];
        const currentIndex = tahapanStatus.indexOf(item.status);

        if (currentIndex !== -1 && currentIndex < tahapanStatus.length - 1) {
            item.status = tahapanStatus[currentIndex + 1];
            renderPesanan();
        }
    };

    function updateBadgeTabPesanan() {
        const bSemua = document.getElementById("badgePesananSemua");
        const bDisortir = document.getElementById("badgePesananDisortir");
        const bDikemas = document.getElementById("badgePesananDikemas");
        const bDikirim = document.getElementById("badgePesananDikirim");
        const bSelesai = document.getElementById("badgePesananSelesai");

        if (bSemua) bSemua.textContent = dataPesanan.length;
        if (bDisortir) bDisortir.textContent = dataPesanan.filter(p => p.status === "Disortir").length;
        if (bDikemas) bDikemas.textContent = dataPesanan.filter(p => p.status === "Dikemas").length;
        if (bDikirim) bDikirim.textContent = dataPesanan.filter(p => p.status === "Dikirim").length;
        if (bSelesai) bSelesai.textContent = dataPesanan.filter(p => p.status === "Selesai").length;
    }

    const semuaTabPesanan = document.querySelectorAll(".tab-pesanan");
    semuaTabPesanan.forEach(tab => {
        tab.addEventListener("click", function() {
            semuaTabPesanan.forEach(t => t.classList.remove("aktif"));
            this.classList.add("aktif");

            const teksTab = this.childNodes[0].nodeValue.trim();
            if (teksTab.includes("Semua Pesanan")) statusFilterAktif = "Semua Pesanan";
            else statusFilterAktif = teksTab;

            halPesanan = 1;
            renderPesanan();
        });
    });

    window.halamanBerikutnyaPesanan = function() {
        if (halPesanan * limitPesanan < totalDataPesananFilter) { halPesanan++; renderPesanan(); }
    };
    window.halamanSebelumnyaPesanan = function() {
        if (halPesanan > 1) { halPesanan--; renderPesanan(); }
    };

    renderPesanan();

    // --- 8. DATA PENGGUNA ---
    const dataPengguna = [
        { id: "USR-0048", nama: "Dewi Lestari", email: "dewi.lestari@email.com", peran: "Pembeli / Member", status: "Ditangguhkan", waktu: "bulan", histori: "Akun ditangguhkan bulan ini karena pelanggaran syarat." },
        { id: "USR-0015", nama: "Rian Hidayat", email: "rian.staff@toko.com", peran: "Admin Toko", status: "Aktif", waktu: "hari", histori: "Login terakhir hari ini pukul 08:30 WIB." },
        { id: "USR-0012", nama: "Siti Rahma", email: "siti.rahma@email.com", peran: "Pembeli / Member", status: "Aktif", waktu: "minggu", histori: "Melakukan 3 kali transaksi minggu ini." },
        { id: "USR-0009", nama: "Bambang Pamungkas", email: "bambang@email.com", peran: "Pembeli / Member", status: "Aktif", waktu: "bulan", histori: "Terdaftar sebagai member sejak sebulan lalu." }
    ];

    let halPengguna = 1;
    const limitPengguna = 3;
    let totalDataPenggunaFilter = dataPengguna.length;

    function renderPengguna() {
        const tbody = document.getElementById("tabelPenggunaBody");
        const info = document.getElementById("infoPaginationPengguna");
        const teksHal = document.getElementById("teksHalamanPengguna");
        const inputCariUser = document.querySelector("#halaman-pengguna .kotak-cari-tabel input");
        const filterWaktuPengguna = document.getElementById("filterWaktuPengguna");

        if (!tbody) return;

        const keyword = inputCariUser ? inputCariUser.value.toLowerCase() : "";
        const waktuPilih = filterWaktuPengguna ? filterWaktuPengguna.value : "semua";

        const dataFilter = dataPengguna.filter(user => {
            const cocokKeyword = user.nama.toLowerCase().includes(keyword) || user.email.toLowerCase().includes(keyword);
            const cocokWaktu = (waktuPilih === "semua" || user.waktu === waktuPilih);
            return cocokKeyword && cocokWaktu;
        });

        totalDataPenggunaFilter = dataFilter.length;
        tbody.innerHTML = "";
        
        const mulai = (halPengguna - 1) * limitPengguna;
        const selesai = mulai + limitPengguna;
        const sliceData = dataFilter.slice(mulai, selesai);

        sliceData.forEach((user, idx) => {
            const no = (halPengguna - 1) * limitPengguna + idx + 1;
            tbody.innerHTML += `
                <tr class="baris-data">
                    <td style="font-weight: 600; color: #64748b;">${no}</td>
                    <td style="font-weight: 600; color: #0f172a;">${user.id}</td>
                    <td>
                        <div style="font-weight: 600; color: #0f172a;">${user.nama}</div>
                        <span class="sub-teks">${user.email}</span>
                    </td>
                    <td><span class="badge-role">${user.peran}</span></td>
                    <td><span class="${user.status === 'Aktif' ? 'sel-status' : 'status-mati'}">${user.status}</span></td>
                    <td class="rata-kanan">
                        <button type="button" class="tombol-kecil">${user.status === 'Aktif' ? 'Blokir' : 'Aktifkan'}</button>
                    </td>
                    <div class="tooltip-histori">
                        <strong>Histori Aktivitas Akun</strong>
                        ${user.histori}
                    </div>
                </tr>
            `;
        });

        if (info) info.textContent = `Menampilkan ${mulai + 1}-${Math.min(selesai, dataFilter.length)} dari total ${dataFilter.length} pengguna`;
        if (teksHal) teksHal.textContent = halPengguna;
    }

    const inputCariPengguna = document.querySelector("#halaman-pengguna .kotak-cari-tabel input");
    if (inputCariPengguna) {
        inputCariPengguna.addEventListener("input", function() { halPengguna = 1; renderPengguna(); });
    }
    const selectFilterWaktuPengguna = document.getElementById("filterWaktuPengguna");
    if (selectFilterWaktuPengguna) {
        selectFilterWaktuPengguna.addEventListener("change", function() { halPengguna = 1; renderPengguna(); });
    }

    window.halamanBerikutnyaPengguna = function() {
        if (halPengguna * limitPengguna < totalDataPenggunaFilter) { halPengguna++; renderPengguna(); }
    };
    window.halamanSebelumnyaPengguna = function() {
        if (halPengguna > 1) { halPengguna--; renderPengguna(); }
    };

    renderPengguna();

    // --- 9. LOGIKA MODAL TAMBAH ADMIN ---
    const tombolTambahAdmin = document.querySelector("#halaman-pengguna .tombol-utama-gelap");
    const modalTambahAdmin = document.getElementById("modalTambahAdmin");
    const tutupModalBtn = document.getElementById("tutupModalBtn");
    const batalModalBtn = document.getElementById("batalModalBtn");
    const formTambahAdmin = document.getElementById("formTambahAdmin");

    if (modalTambahAdmin) {
        modalTambahAdmin.classList.add("sembunyi");
    }

    if (tombolTambahAdmin && modalTambahAdmin) {
        tombolTambahAdmin.addEventListener("click", function () {
            modalTambahAdmin.classList.remove("sembunyi");
        });
    }

    function tutupModal() {
        if (modalTambahAdmin) {
            modalTambahAdmin.classList.add("sembunyi");
            if (formTambahAdmin) formTambahAdmin.reset();
        }
    }

    if (tutupModalBtn) tutupModalBtn.addEventListener("click", tutupModal);
    if (batalModalBtn) batalModalBtn.addEventListener("click", tutupModal);

    if (modalTambahAdmin) {
        modalTambahAdmin.addEventListener("click", function (e) {
            if (e.target === modalTambahAdmin) {
                tutupModal();
            }
        });
    }

    if (formTambahAdmin) {
        formTambahAdmin.addEventListener("submit", function (e) {
            e.preventDefault();
            const nama = document.getElementById("inputNamaAdmin").value;
            const email = document.getElementById("inputEmailAdmin").value;
            const peran = document.getElementById("inputPeranAdmin").value;

            dataPengguna.unshift({
                id: "USR-00" + Math.floor(Math.random() * 90 + 10),
                nama: nama,
                email: email,
                peran: peran,
                status: "Aktif",
                waktu: "hari",
                histori: "Akun admin baru dibuat hari ini."
            });

            renderPengguna();
            tutupModal();
        });
    }

    // --- 10. LOGIKA MODAL DETAIL PESANAN ---
    const modalDetailPesanan = document.getElementById("modalDetailPesanan");
    const tutupModalDetailBtn = document.getElementById("tutupModalDetailBtn");
    const tutupDetailBtn = document.getElementById("tutupDetailBtn");

    window.tampilkanDetailPesanan = function(data) {
        if (!modalDetailPesanan) return;
        
        document.getElementById("detailIdPesanan").textContent = `Rincian Pesanan (${data.id})`;
        document.getElementById("detailNamaPemesan").textContent = data.nama;
        document.getElementById("detailProdukPesanan").textContent = data.produk;
        document.getElementById("detailTotalHarga").textContent = data.total;
        
        const badgeStatus = document.getElementById("detailStatusPesanan");
        badgeStatus.textContent = data.status;

        modalDetailPesanan.classList.remove("sembunyi");
    };

    function tutupModalDetail() {
        if (modalDetailPesanan) {
            modalDetailPesanan.classList.add("sembunyi");
        }
    }

    if (tutupModalDetailBtn) tutupModalDetailBtn.addEventListener("click", tutupModalDetail);
    if (tutupDetailBtn) tutupDetailBtn.addEventListener("click", tutupModalDetail);

    if (modalDetailPesanan) {
        modalDetailPesanan.addEventListener("click", function (e) {
            if (e.target === modalDetailPesanan) {
                tutupModalDetail();
            }
        });
    }
});