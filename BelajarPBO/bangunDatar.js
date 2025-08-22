class LuasBangunDatar {
    constructor(bangun){
        this.bangun = bangun;
    }

    luas(){
        console.log(`Luas ${this.bangun} belum didefenisikan`);
    }
}

//child persegi
class Persegi extends LuasBangunDatar {
    constructor(sisi){
        super("Persegi");
        this.sisi = sisi;
    }

    
    info(){
        console.log(`Luas ${this.bangun} dengan sisi ${this.sisi} = ` , this.sisi*this.sisi);
    }
}

//child persegi panjang
class PersegiPanjang extends LuasBangunDatar {
    constructor(panjang,lebar){
        super("Persegi Panjang");
        this.panjang = panjang;
        this.lebar = lebar;
    }

    luas(){
        return this.panjang * this.lebar;
    }
    info(){
        console.log(`Luas ${this.bangun} dengan panjang ${this.panjang} dan lebar ${this.lebar} = ${persegiPanjang1.luas()}`);
    }
}

//child segitiga
class Segitiga extends LuasBangunDatar {
    constructor(alas,tinggi){
        super("Segitiga");
        this.alas = alas;
        this.tinggi = tinggi;
    }

    luas(){
        return this.alas * this.tinggi / 2;
    }
    info(){
        console.log(`Luas ${this.bangun} dengan alas ${this.alas} dan tinggi ${this.tinggi} = ${segitiga1.luas()}`);
    }
}

//child lingkaran
class Lingkaran extends LuasBangunDatar {
    constructor(jari) {
        super("Lingkaran");
        this.jari = jari;
    }

    luas(){
        return 3.14 * this.jari **2;
    }
    info(){
        console.log(`Luas ${this.bangun} dengan jari-jari ${this.jari} = ${lingkaran1.luas()}`);
    }
}

//child jajar genjang
class JajarGenjang extends LuasBangunDatar {
    constructor(alas, tinggi) {
        super("Jajar Genjang");
        this.alas = alas;
        this.tinggi = tinggi;
    }

    luas() {
        return this.alas * this.tinggi;
    }
    info(){
        console.log(`Luas ${this.bangun} dengan alas ${this.alas} dan tinggi ${this.tinggi} = ${jajarGenjang1.luas()}`);
    }
}

// instantiate
var persegi1 = new Persegi(4);
persegi1.info();

var persegiPanjang1 = new PersegiPanjang(5, 3);
persegiPanjang1.info();

var segitiga1 = new Segitiga(6, 4);
segitiga1.info();

var lingkaran1 = new Lingkaran(7);
lingkaran1.info();

var jajarGenjang1 = new JajarGenjang(8, 5);
jajarGenjang1.info();