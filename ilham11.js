const produk = [
  {
    id: 1,
    nama: "Topi Rimba",
    kategori: "topi",
    harga: 125000,
    gambar: "wel.jpg"
  },
  {
    id: 2,
    nama: "Baju Adat",
    kategori: "pakaian",
    harga: 500000,
    gambar: "adat.jpg"
  },
  {
    id: 3,
    nama: "Jam Tangan",
    kategori: "aksesoris",
    harga: 550000,
    gambar: "jam.jpg"
  },
  {
    id: 4,
    nama: "Kemeja Polos",
    kategori: "pakaian",
    harga: 200000,
    gambar: "hihu3.jpg"
  },
  {
    id: 5,
    nama: "Celana Chino",
    kategori: "pakaian",
    harga: 175000,
    gambar: "yes.jpg"
  },
  {
    id: 6,
    nama: "Topi Kasual",
    kategori: "topi",
    harga: 65000,
    gambar: "pi12.webp"
  },
  {
    id: 7,
    nama: "Sneakers Casual",
    kategori: "aksesoris",
    harga: 275000,
    gambar: "sepatuu.webp"
  },
  {
    id: 8,
    nama: "tas kanvas",
    kategori: "aksesoris",
    harga: 150000,
    gambar: "tass1.jpg"
  }
];

let keranjang = [];

const daftarProduk = document.getElementById("daftarProduk");
const cari = document.getElementById("cari");
const filter = document.getElementById("filter");
const isiKeranjang = document.getElementById("isiKeranjang");
const totalEl = document.getElementById("total");
const keranjangBtn = document.getElementById("keranjangBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const formCheckout = document.getElementById("formCheckout");
const ringkasan = document.getElementById("ringkasan");

function formatRupiah(angka) {
  return angka.toLocaleString("id-ID");
}

function tampilProduk() {
  const kata = cari.value.toLowerCase();
  const kategori = filter.value;

  daftarProduk.innerHTML = "";

  const hasil = produk.filter(p => {
    const cocokNama = p.nama.toLowerCase().includes(kata);
    const cocokKategori = kategori === "semua" || p.kategori === kategori;
    return cocokNama && cocokKategori;
  });

  hasil.forEach(p => {
    const kartu = document.createElement("div");
    kartu.className = "kartu";
    kartu.innerHTML = `
      <img src="${p.gambar}" alt="${p.nama}">
      <h3>${p.nama}</h3>
      <p class="kategori">${p.kategori}</p>
      <p class="harga">Rp${formatRupiah(p.harga)}</p>
      <button onclick="tambahKeranjang(${p.id})">Beli Sekarang</button>
    `;
    daftarProduk.appendChild(kartu);
  });
}

function tambahKeranjang(id) {
  const item = keranjang.find(p => p.id === id);

  if (item) {
    item.jumlah++;
  } else {
    const p = produk.find(x => x.id === id);
    keranjang.push({ ...p, jumlah: 1 });
  }

  tampilKeranjang();
}

function kurangJumlah(id) {
  const item = keranjang.find(p => p.id === id);
  if (!item) return;

  item.jumlah--;

  if (item.jumlah === 0) {
    hapusProduk(id);
    return;
  }

  tampilKeranjang();
}

function hapusProduk(id) {
  keranjang = keranjang.filter(p => p.id !== id);
  tampilKeranjang();
}

function tampilKeranjang() {
  let total = 0;
  let jumlahSemua = 0;

  if (keranjang.length === 0) {
    isiKeranjang.innerHTML = "Keranjang masih kosong.";
  } else {
    isiKeranjang.innerHTML = "";

    keranjang.forEach(p => {
      const subtotal = p.harga * p.jumlah;
      total += subtotal;
      jumlahSemua += p.jumlah;

      isiKeranjang.innerHTML += `
        <div>
          ${p.nama} - Rp${formatRupiah(p.harga)}
          x${p.jumlah} = Rp${formatRupiah(subtotal)}
          <button onclick="kurangJumlah(${p.id})">-</button>
          <button onclick="tambahKeranjang(${p.id})">+</button>
          <button onclick="hapusProduk(${p.id})">Hapus</button>
        </div>
      `;
    });

    ringkasan.innerHTML = "";
    keranjang.forEach(p => {
      ringkasan.innerHTML += `<p>${p.nama} x${p.jumlah}</p>`;
    });
    ringkasan.innerHTML += `<h3>Total: Rp${formatRupiah(total)}</h3>`;
  }

  totalEl.textContent = formatRupiah(total);
  keranjangBtn.textContent = `Keranjang (${jumlahSemua})`;
}

cari.addEventListener("input", tampilProduk);
filter.addEventListener("change", tampilProduk);

keranjangBtn.addEventListener("click", () => {
  document.getElementById("keranjang").scrollIntoView();
});

checkoutBtn.addEventListener("click", () => {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  document.getElementById("checkout").scrollIntoView();
});

formCheckout.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const pembayaran = document.getElementById("pembayaran").value;

  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  if (nama === "" || telepon === "" || alamat === "" || pembayaran === "") {
    alert("Isi semua data dengan benar!");
    return;
  }

  if (telepon.length < 10) {
    alert("Nomor telepon tidak valid!");
    return;
  }

  alert(`Terima kasih ${nama}! Pesanan berhasil dibuat.`);

  keranjang = [];
  tampilKeranjang();
  formCheckout.reset();
});

tampilProduk();
tampilKeranjang();