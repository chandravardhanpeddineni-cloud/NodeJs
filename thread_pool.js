const crypto = require('crypto')


//we can change the no of thread we can use by using
process.env.UV_THREADPOOL_SIZE = 2;

// if we can uses only 2 threads to run the below code it takes time to run the below code first it run 2 callbacks and after it free and then it's runs the next 2 
crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,data) => {
    console.log("1. crypto pbkdf2 done");
})
crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,data) => {
    console.log("2. crypto pbkdf2 done");
})
crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,data) => {
    console.log("3. crypto pbkdf2 done");
})
crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,data) => {
    console.log("4. crypto pbkdf2 done");
})