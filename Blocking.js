const crypto = require("crypto");

//pbkdf2 = password base key deravtive Function


//Synchronous function - WILL BLOCK THE MAIN THREAD - DON'T USE IT
crypto.pbkdf2Sync("password","salt",5000000,50,"sha512");
console.log("First key Generated");

//Async function
crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,key) => {
    console.log("Second key Generated",key);
})