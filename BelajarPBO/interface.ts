interface Animal{
    nama : string;
    suara() : void;
}

interface Category{
    deskripsi: string;
}

class Cat implements Animal, Category{
    nama: string;
    deskripsi: string;

    constructor(nama: string, deskripsi: string){
        this.nama = nama;
        this.deskripsi = deskripsi;
    }
    suara(): void {
        console.log(`${this.nama} ${this.deskripsi} says meoww`);
    }
}

const kucing1 = new Cat("Kitty", "mamalia");
kucing1.suara();