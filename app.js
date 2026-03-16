require("./xyz.js")
const { add, multipy } =  require("./Calculate/index.js")
const data = require("./data.json")

z = "Hello, Mahesh";
console.log(z); // don't show error because we are using non-strict mode(cjs)

var a = 20;
var b = 29;

console.log(data);
add(a,b);
multipy(a,b);

// console.log(global); // global ref to global obj 

// console.log(globalThis) //globalThis also ref to global obj 


