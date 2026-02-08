class Father {
    constructor() {
        this.first_name = "Rakib";
        this.last_name = "Islam";
    }

    getName() {
        console.log(this.first_name + " " + this.last_name);
    }
}

class Son extends Father {
    getName() {
        console.log("I am son");
    }

}

const obj = new Son();
obj.getName();