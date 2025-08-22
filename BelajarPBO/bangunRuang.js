// Parent class
class VolumeBangunRuang {
    constructor(ruang) {
        this.ruang = ruang;
    }

    volume() {
        console.log(`Volume ${this.ruang} belum didefinisikan.`);
    }
}

//child kubus
class Kubus extends VolumeBangunRuang {
    constructor(sisi) {
        super("Kubus");
        this.sisi = sisi;
    }

    info(){
        console.log(`Volume ${this.ruang} dengan sisi ${this.sisi} = ` , this.sisi **3);
    }
}

//child balok
class Balok extends VolumeBangunRuang {
    constructor(panjang, lebar, tinggi) {
        super("Balok");
        this.panjang = panjang;
        this.lebar = lebar;
        this.tinggi = tinggi;
    }

    info(){
        console.log(`Volume ${this.ruang} dengan panjang ${this.panjang} lebar ${this.lebar} tinggi ${this.tinggi} = ` , this.panjang * this.lebar * this.tinggi);
    }
}

//child tabung
class Tabung extends VolumeBangunRuang {
    constructor(jari, tinggi) {
        super("Tabung");
        this.jari = jari;
        this.tinggi = tinggi;
    }

    info(){
        console.log(`Volume ${this.ruang} dengan jari-jari ${this.jari} dan tinggi ${this.tinggi} = ` , 3.14 * this.jari ** 2 *this.tinggi);
    }
}

//instantiate
var kubus1 = new Kubus(10);
kubus1.info();

var balok1 = new Balok(6, 2, 7);
balok1.info();

var tabung1 = new Tabung(7, 8);
tabung1.info();