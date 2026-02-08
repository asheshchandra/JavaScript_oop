class Father{
    constructor(){
        console.log("I am Father");
    }
}

class Son extends Father{
    constructor(){
        super();
        console.log("I am Son");
    }
}

new Son();