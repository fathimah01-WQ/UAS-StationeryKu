"use strict";

const products = [
    {
        id: 1,
        nama: "Buku Tulis",
        harga: 5000,
        kategori: "Alat Tulis",
        gambar: "gambar/buku tulis.webp",
        deskripsi: "Buku catetan sekolah.",
        detail: " Garisannya rapi, cocok buat mencatat materi pelajaran tiap hari."
    },
    {
        id: 2,
        nama: "Pulpen",
        harga: 3000,
        kategori: "Alat Tulis",
        gambar: "gambar/pulpen.png",
        deskripsi: "Pulpen tinta warna-warni.",
        detail: "Nyaman dipakai buat nulis catatan atau ngerjain tugas biar maki rapi."
    },
    {
        id: 3,
        nama: "Pensil",
        harga: 2500,
        kategori: "Alat Tulis",
        gambar: "gambar/pensil.png",
        deskripsi: "Pensil buat nulis atau sketsa.",
        detail: "Kalau ada salah, tinggal hapus."
    },
    {
        id: 4,
        nama: "Penghapus",
        harga: 2000,
        kategori: "Alat Tulis",
        gambar: "gambar/penghapus.png",
        deskripsi: "Penghapus andalan",
        detail: "Amouh untuk menghapu bekas pensil tanpa bikin kertas jadi kotor atau robek."
    },
    {
        id: 5,
        nama: "Penggaris",
        harga: 4000,
        kategori: "Perlengkapan Gambar",
        gambar: "gambar/penggaris.jpg",
        deskripsi: "Penggaris plastik.",
        detail: "Biar bikin garis di buku jadi rapi saat mengerjakan tugas MTK atau seni."
    },
    {
        id: 6,
        nama: "Buku Gambar",
        harga: 8000,
        kategori: "Perlengkapan Gambar",
        gambar: "gambar/buku gambar.jpg",
        deskripsi: "Buku gambar khusus mewarnai.",
        detail: "kertasnya pas buat tempat menuangkan ide gambar atau coret-coret kreatifmu."
    },
    {
        id: 7,
        nama: "Tip-ex",
        harga: 3500,
        kategori: "Alat Tulis",
        gambar: "gambar/tip-ex.png",
        deskripsi: "Tip-ex kertas simpel",
        detail: "cocok buat memperbaiki catatan yang salah saat menggunakan pulpen."
    }
];

class Product {

    constructor(data) {
        this.id = data.id;
        this.nama = data.nama;
        this.harga = data.harga;
        this.kategori = data.kategori;
        this.gambar = data.gambar;
        this.deskripsi = data.deskripsi;
        this.detail = data.detail;
    }

    formatHarga() {
        return "Rp" + this.harga.toLocaleString("id-ID");
    }

    getInfo() {
        return `${this.nama} - ${this.kategori}`;
    }

    static namaAplikasi() {
        return "StationeryKu";
    }
}

class StationeryProduct extends Product {
    constructor(data) {
        super(data);
    }

    getInfo() {
        return `${this.nama} adalah produk kategori ${this.kategori}.`;
    }
}

const productObjects = products.map(
    data => new StationeryProduct(data)
);

function tampilkanproduk(dataproduk) {
    const productList = document.getElementById("productList");

    if(dataproduk.length === 0) {
        productList.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    productList.innerHTML = dataproduk.map(produk => {

        const { id, nama, harga, gambar, deskripsi, detail } = produk;

        return `
            <article class="product-card">
            
                <img
                    src="${produk.gambar}"
                    alt="${produk.nama}"
                    class="product-photo"
                >

                <p title="${produk.getInfo()}">
                    <strong>${produk.formatHarga()}</strong>
                </p>
                
                <h3>${nama}</h3>
                
                <p>${deskripsi}</p>
                
                <p><strong>Rp${harga.toLocaleString("id-ID")}</strong></p>
                
                <button class="detailBtn" data-id="${id}">
                    Lihat detail
                </button>
                
                <div class="detail" id="detail-${id}">
                    <p>${detail}</p>
                </div>
            </article>
        `;
    }).join("");
}

const formatKategori = function(kategori) {
    return kategori.toUpperCase();
};

let kategoriAktif = "Semua";

function cariDanFilter() {

    const keyword = document.getElementById("searchInput").value.toLowerCase();

    const hasil = productObjects.filter(produk => {

        const cocokNama = produk.nama.toLowerCase().includes(keyword);

        const cocokKategori = kategoriAktif === "Semua" || produk.kategori === kategoriAktif;

    return cocokNama && cocokKategori;
    });

    tampilkanproduk(hasil);
}

class Counter {
    #angka;

    constructor(angkaAwal = 0) {
        this.#angka = angkaAwal;
    }

    tambah() {
        this.#angka++;
        return this.#angka;
    }

    kurang() {
        this.#angka--;

        if (this.#angka < 0) {
            this.#angka = 0;
        }

        return this.#angka;
    }

    getAngka() {
        return this.#angka;
    }
}

const penghitung = new Counter();

document
    .getElementById("searchInput")
    .addEventListener("input", cariDanFilter);

    document.querySelectorAll("[data-category]")
        .forEach(tombol => {

            tombol.addEventListener("click", function() {

                kategoriAktif = this.dataset.category;

                cariDanFilter();
            });
        });

        document.getElementById("productList")
            .addEventListener("click", function(event) {

                if (event.target.classList.contains("detailBtn")) {

                    const id = event.target.dataset.id;

                    const detail = document.getElementById("detail-" + id);

                    detail.classList.toggle("show");

                    event.target.textContent =
                        detail.classList.contains("show")
                        ? "Tutup Detail"
                        : "Lihat Detail";
                }
            });

            const CounterValue = document.getElementById("CounterValue");

            document.getElementById("plusBtn")
                .addEventListener("click", function() {

                    CounterValue.textContent = penghitung.tambah();
                });

                document.getElementById("minusBtn")
                    .addEventListener("click", function() {

                        CounterValue.textContent = penghitung.kurang();
                    });

                    const produkTambahan = {
                        id: 8,
                        nama: "Stabilo",
                        harga: 6000,
                        kategori: "Alat Tulis",
                        gambar: "gambar/stabilo.jpg",
                        deskripsi: "Alat untuk menandai tulisan.",
                        detail: "Digunakan untuk memberikan tanda pada informasi penting."
                    };

                    const semuaProduk = [...products, produkTambahan];

                    const totalHarga = products.reduce(
                        (total, produk) => total + produk.harga,
                        0
                    );

                    console.log("Total harga semua produk:", totalHarga);

                    function prosesCallback(callback) {

                        callback("Data StationeryKu berhasil diproes");
                    }

                    prosesCallback(function(pesan) {
                        console.log(pesan);
                    });

                    function ambilData() {
                        return new Promise((resolve) => {

                            resolve(products);
                        });
                    }

                    async function tampilkanDataAsync() {

                        try {
                            const data = await ambilData();

                            console.log("Data berhasil dibaca:", data);
                        } catch (error) {

                            console.log("Terjadi kesalahan:", error);
                        }
                    }

                    const { nama, harga } = products[0];

                    console.log("Produk pertama:", nama);
                    console.log("Harganya:", harga);

                    console.log("Nama aplikasi:", Product.namaAplikasi());

                    tampilkanproduk(productObjects);

                    tampilkanDataAsync();