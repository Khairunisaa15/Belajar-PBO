class Parent {
    constructor(greeting) {
        this.greeting = greeting;
    }
    parentSay() {
        console.log(`${this.greeting} this is the parent class.`);
    }
}

// child class
class Child extends Parent {
    constructor(greeting, name) {
        super(greeting);
        this.name = name;
    }

    childSay() {
        console.log(`${this.greeting} , ${this.name} this is the child class`);
    }
}

//instantiate
var parent1 = new Parent("Hai");
parent1.parentSay();

var child1 = new Child("Hello", "Mark");
child1.childSay();