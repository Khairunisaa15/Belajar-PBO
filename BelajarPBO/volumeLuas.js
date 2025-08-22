// anak anak
var Kubus = /** @class */ (function () {
    function Kubus(sisi) {
        this.nama = "Kubus";
        this.sisi = sisi;
    }
    Kubus.prototype.hitungVolume = function () {
        return Math.pow(this.sisi, 3);
    };
    Kubus.prototype.tampilkanVolume = function () {
        console.log("Volume ".concat(this.nama, " adalah ").concat(this.hitungVolume().toFixed(0)));
    };
    Kubus.prototype.hitungLuasPermukaan = function () {
        return 6 * Math.pow(this.sisi, 2);
    };
    Kubus.prototype.tampilkanLuasPermukaan = function () {
        console.log("Luas permukaan ".concat(this.nama, " adalah ").concat(this.hitungLuasPermukaan().toFixed(0)));
    };
    return Kubus;
}());
var Balok = /** @class */ (function () {
    function Balok(panjang, lebar, tinggi) {
        this.nama = "Balok";
        this.panjang = panjang;
        this.lebar = lebar;
        this.tinggi = tinggi;
    }
    Balok.prototype.hitungVolume = function () {
        return this.panjang * this.lebar * this.tinggi;
    };
    Balok.prototype.tampilkanVolume = function () {
        console.log("Volume ".concat(this.nama, " adalah ").concat(this.hitungVolume().toFixed(0)));
    };
    Balok.prototype.hitungLuasPermukaan = function () {
        return 2 * (this.panjang * this.lebar + this.panjang * this.tinggi + this.lebar * this.tinggi);
    };
    Balok.prototype.tampilkanLuasPermukaan = function () {
        console.log("Luas permukaan ".concat(this.nama, " adalah ").concat(this.hitungLuasPermukaan().toFixed(0)));
    };
    return Balok;
}());
var Tabung = /** @class */ (function () {
    function Tabung(jariJari, tinggi) {
        this.nama = "Tabung";
        this.jariJari = jariJari;
        this.tinggi = tinggi;
    }
    Tabung.prototype.hitungVolume = function () {
        return Math.PI * Math.pow(this.jariJari, 2) * this.tinggi;
    };
    Tabung.prototype.tampilkanVolume = function () {
        console.log("Volume ".concat(this.nama, " adalah ").concat(this.hitungVolume().toFixed(0)));
    };
    Tabung.prototype.hitungLuasPermukaan = function () {
        return 2 * Math.PI * this.jariJari * (this.jariJari + this.tinggi);
    };
    Tabung.prototype.tampilkanLuasPermukaan = function () {
        console.log("Luas permukaan ".concat(this.nama, " adalah ").concat(this.hitungLuasPermukaan().toFixed(0)));
    };
    return Tabung;
}());
var kubus = new Kubus(4);
kubus.tampilkanVolume();
kubus.tampilkanLuasPermukaan();
var balok = new Balok(5, 3, 2);
balok.tampilkanVolume();
balok.tampilkanLuasPermukaan();
var tabung = new Tabung(3, 7);
tabung.tampilkanVolume();
tabung.tampilkanLuasPermukaan();
