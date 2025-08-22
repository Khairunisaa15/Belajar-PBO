// orangtua1
interface Volume {
    nama: string;
    hitungVolume(): number;
    tampilkanVolume(): void;
}

// orangtua2
interface Luas {
    hitungLuasPermukaan(): number;
    tampilkanLuasPermukaan(): void;
}

// anak anak
class Kubus implements Volume, Luas {
    nama: string;
    sisi: number;

    constructor(sisi: number) {
        this.nama = "Kubus";
        this.sisi = sisi;
    }

    hitungVolume(): number {
        return this.sisi ** 3;
    }

    tampilkanVolume(): void {
        console.log(`Volume ${this.nama} adalah ${this.hitungVolume().toFixed(0)}`);
    }

    hitungLuasPermukaan(): number {
        return 6 * this.sisi ** 2;
    }

    tampilkanLuasPermukaan(): void {
        console.log(`Luas permukaan ${this.nama} adalah ${this.hitungLuasPermukaan().toFixed(0)}`);
    }
}

class Balok implements Volume, Luas {
    nama: string;
    panjang: number;
    lebar: number;
    tinggi: number;

    constructor(panjang: number, lebar: number, tinggi: number) {
        this.nama = "Balok";
        this.panjang = panjang;
        this.lebar = lebar;
        this.tinggi = tinggi;
    }

    hitungVolume(): number {
        return this.panjang * this.lebar * this.tinggi;
    }

    tampilkanVolume(): void {
        console.log(`Volume ${this.nama} adalah ${this.hitungVolume().toFixed(0)}`);
    }

    hitungLuasPermukaan(): number {
        return 2 * (this.panjang * this.lebar + this.panjang * this.tinggi + this.lebar * this.tinggi);
    }

    tampilkanLuasPermukaan(): void {
        console.log(`Luas permukaan ${this.nama} adalah ${this.hitungLuasPermukaan().toFixed(0)}`);
    }
}

class Tabung implements Volume, Luas {
    nama: string;
    jariJari: number;
    tinggi: number;

    constructor(jariJari: number, tinggi: number) {
        this.nama = "Tabung";
        this.jariJari = jariJari;
        this.tinggi = tinggi;
    }

    hitungVolume(): number {
        return Math.PI * this.jariJari ** 2 * this.tinggi;
    }

    tampilkanVolume(): void {
        console.log(`Volume ${this.nama} adalah ${this.hitungVolume().toFixed(0)}`);
    }

    hitungLuasPermukaan(): number {
        return 2 * Math.PI * this.jariJari * (this.jariJari + this.tinggi);
    }

    tampilkanLuasPermukaan(): void {
        console.log(`Luas permukaan ${this.nama} adalah ${this.hitungLuasPermukaan().toFixed(0)}`);
    }
}


const kubus = new Kubus(4);
kubus.tampilkanVolume();
kubus.tampilkanLuasPermukaan();

const balok = new Balok(5, 3, 2);
balok.tampilkanVolume();
balok.tampilkanLuasPermukaan();

const tabung = new Tabung(3, 7);
tabung.tampilkanVolume();
tabung.tampilkanLuasPermukaan();