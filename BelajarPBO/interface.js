var Cat = /** @class */ (function () {
    function Cat(nama, deskripsi) {
        this.nama = nama;
        this.deskripsi = deskripsi;
    }
    Cat.prototype.suara = function () {
        console.log("".concat(this.nama, " ").concat(this.deskripsi, " says meoww"));
    };
    return Cat;
}());
var kucing1 = new Cat("Kitty", "mamalia");
kucing1.suara();
