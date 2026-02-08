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

}

const obj = new Father();
console.log(obj.first_name);
console.log(obj.last_name);
obj.getName();