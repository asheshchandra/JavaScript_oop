class Person{

    first_name='Jhon'
    last_name = 'Deo'

    getName(){
        console.log(this.first_name+this.last_name)
    }
}
let obj = new Person();
console.log(obj.first_name);
console.log(obj.last_name);
obj.getName();