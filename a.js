function x(){
    var s=121;
    console.log(s)
}
// console.log(s)

for(let i=1;i<=5;i++){
    setTimeout(()=>{
        console.log(i);
    },1000);
}
if (true){
    var age=22;
    console.log(age);
}
console.log(age);

function greet(greeting){
    return function(name){
        return `${greeting} ${name}`;
    }
}
const sayHello = greet("Hello");

console.log(sayHello("Praful"))
console.log(sayHello("Rahul"))