class Car{
    constructor(brand){
        this.brand = brand;
    }
}

//instantiate the class
var mobil1 = new Car('Pajero');
console.log(mobil1.brand);
//instantiate second object
var mobil2 = new Car('Toyota');
console.log(mobil2.brand);



class Peserta{
    constructor(biodata){
        this.biodata = biodata;
    }
}
var nama = new Peserta('Nisa');
console.log(nama.biodata);
var umur = new Peserta('21');
console.log(umur.biodata);
var proglat = new Peserta('Pengembangan Website');
console.log(proglat.biodata);


class Data{
    constructor(nama,umur,proglat){
        this.nama = nama;
        this.umur = umur;
        this.proglat = proglat;
    }
}
var peserta1 = new Data('Nisa', 21, 'Pengembangan Web');
console.log(peserta1.nama);
console.log(peserta1.umur);
console.log(peserta1.proglat);


