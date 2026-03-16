const fs = require("fs");
Promise.resolve("promises").then(console.log);

fs.readFile("./data.txt","utf8",() => {
    console.log("FIle was readed");
})

process.nextTick(() => {
    process.nextTick(() => console.log("inner nextTick"));
    console.log("nextTick");
})

setTimeout(() =>{
    console.log("timer expired");
},0);

setImmediate(() => {
    console.log("setImmediate");
})
console.log("Last line");