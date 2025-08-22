const readline = require("readline");

// Class Menu (Encapsulation)
class Menu {
  constructor(nama, harga, stok) {
    this._nama = nama;
    this._harga = harga;
    this._stok = stok;
  }

  get nama() {
    return this._nama;
  }

  get harga() {
    return this._harga;
  }

  get stok() {
    return this._stok;
  }

  kurangiStok(jumlah) {
    if (this._stok >= jumlah) {
      this._stok -= jumlah;
      return true;
    }
    return false;
  }
}

// Class Transaksi (Parent)
class Transaksi {
  constructor(menu, jumlah) {
    this.menu = menu;
    this.jumlah = jumlah;
    this.subtotal = menu.harga * jumlah;
  }

  hitungPajak() {
    return this.subtotal * 0.1;
  }

  hitungTotal() {
    return this.subtotal + this.hitungPajak();
  }

  // Polymorphic method
  cetakNota() {
    console.log("Nota transaksi:");
  }
}


// Class NotaPembelian (Child)
// Inheritance + Polymorphism
class NotaPembelian extends Transaksi {
  cetakNota() {
    console.log("\n===== NOTA PEMBELIAN =====");
    console.log(`Menu         : ${this.menu.nama}`);
    console.log(`Jumlah       : ${this.jumlah}`);
    console.log(`Harga Satuan : Rp${this.menu.harga}`);
    console.log(`Subtotal     : Rp${this.subtotal}`);
    console.log(`Pajak (10%)  : Rp${this.hitungPajak()}`);
    console.log(`Total Bayar  : Rp${this.hitungTotal()}`);
    console.log("Terima kasih");
    console.log("==============================\n");
  }
}

// Class Restoran (Encapsulation)
class Restoran {
  constructor() {
    this._menuList = [
      new Menu("Nasi Goreng", 15000, 10),
      new Menu("Mie Ayam", 12000, 8),
      new Menu("Sate Ayam", 18000, 5),
      new Menu("Lontong Sayur", 10000, 7),
      new Menu("Mie Goreng", 13000, 4)
    ];
  }

  tampilkanMenu() {
    console.log("=== Daftar Menu ===");
    this._menuList.forEach((menu, index) => {
      console.log(`${index + 1}. ${menu.nama} - Rp${menu.harga} (Stok: ${menu.stok})`);
    });
  }

  ambilMenu(index) {
    return this._menuList[index];
  }
}

//interaksi
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const restoran = new Restoran();
restoran.tampilkanMenu();

rl.question("Pilih nomor menu: ", (nomorStr) => {
  const nomor = parseInt(nomorStr) - 1;
  const menu = restoran.ambilMenu(nomor);

  if (!menu) {
    console.log("Menu tidak ditemukan.");
    rl.close();
    return;
  }

  rl.question("Jumlah pesanan: ", (jumlahStr) => {
    const jumlah = parseInt(jumlahStr);

    if (menu.kurangiStok(jumlah)) {
      const nota = new NotaPembelian(menu, jumlah);  // inheritance & polymorphism
      nota.cetakNota();  // override method
    } else {
      console.log("Stok tidak mencukupi.");
    }

    rl.close();
  });
});
