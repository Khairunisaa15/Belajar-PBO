//class Car {
    //method
  //  sound() {
   //     return "vroomm... bip..bip"
   // }
//}

//instantiate
//var mobil1 = new Car();
//console.log(mobil1.sound());

//method dengan parameter
//class Car {
    //method
  //  sound(x){
  //      return x + ", suara mobil saya vroomm..bip..bip";
  //  }
//}

//instantiate
//var mobil2 = new Car();
//console.log(mobil2.sound("hello"));

//tipe data, control program di class
class Car {
    constructor(kecepatan){
        this.kecepatan = kecepatan;
    }

    get kecepatan(){
        return this._kecepatan;
    }

    set kecepatan(jumlah){
        if (jumlah < 0){
            console.log('Kecepatan tidak boleh negatif');
            this._valid = false;
        } else{
            this._kecepatan = jumlah;
            this._valid = true;
        }
    }

    info() {
        if (!this._valid){
            return;
        }
        console.log(`Mobil memiliki kecepatan ${this.kecepatan} km/jam`);

        if (this.kecepatan > 0) {
            console.log("Mobil sedang berjalan");
        } else {
            console.log("Mobil sedang berhenti");
        }
    }
}

//instantiate
var mobil1 = new Car(60);
mobil1.info();