class Peserta {
    constructor(nama, umur, proglat, nilai) {
        this.nama = nama;
        this.umur = umur;
        this.proglat = proglat;
        this.nilai = nilai;
    }
    get nilai() {
        return this._nilai;
    }

    set nilai(jumlah) {
        if (jumlah > 100){
            console.log('Nilai tidak valid')
             this._valid = false;
        } else{
            this._nilai = jumlah;
            this._valid = true;
        }
        
    }
    getGrade() {
        if (this.nilai >= 90 && this.nilai <= 100) {
            return "A";
        } else if (this.nilai >= 80 && this.nilai <= 89) {
            return "B";
        } else if (this.nilai >= 70 && this.nilai <= 79) {
            return "C";
        } else if (this.nilai >= 60 && this.nilai <= 69) {
            return "D";
        } else {
            return "Tidak Lulus";
        }
    }

    info() {
        if (!this._valid){
            return;
        }
        console.log(
            `Nama : ${this.nama} | Umur : ${this.umur} | Proglat : ${this.proglat} | Nilai : ${this.nilai} | Grade : ${this.getGrade()}`
        );
    }
}

var peserta1 = new Peserta("Khai", 21, "Pengembangan Web", 200);
peserta1.info();

