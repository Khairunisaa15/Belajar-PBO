//overright
class Vehicle {
    sound() {
        console.log("This is vehicle makes a sound")
    }
}

class Car extends Vehicle {
    sound(){
        console.log("Vroom..vroom");
    }
}

class Bike extends Vehicle {
    sound(){
        console.log("Ring..Ring");
    }
}

var vehicle1 = new Vehicle();
vehicle1.sound();
var vehicle2 = new Car();
vehicle2.sound();
var vehicle3 = new Bike();
vehicle3.sound();

//overloading
class TypeNumber {
    constructor(number){
        this.number = number;
        if (typeof number === "string"){
            this.keterangan = `ini bukan angka, tapi string : ${number}`;
        }else {
            this.keterangan =`ini adalah angka : ${number}`;
        }
    }
    info() {
        console.log(this.keterangan);
    }
}

var number1 = new TypeNumber("hallo");
number1.info();

    
