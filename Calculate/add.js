function add(a,b) {
    console.log(a + b);
}
var c = 10;
console.log(c);
module.exports = {c,add};

// module.exports.c = c;
// module.exports.add = add;     //this is also another pattern to export