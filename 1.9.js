//1

let arr = [
    "http://site.com",
    "https://google.com",
    "http://example.org",
    "test",
    "http://my-site.net"
];

let result = arr.filter(str => str.startsWith("http://"));

console.log(result);


//2

var arr2 = [
    "index.html",
    "style.css",
    "about.html",
    "script.js",
    "contact.html"
];

var result2 = [];

for (var i = 0; i < arr2.length; i++) {
    var str = arr2[i];

    if (str.lastIndexOf(".html") === str.length - 5) {
        result.push(str);
    }
}

console.log(result);

//3

let arr3 = [10, 20, 30, 40, 50];

for (let i = 0; i < arr3.length; i++) {
    arr3[i] = arr3[i] * 1.1;
}

console.log(arr3);