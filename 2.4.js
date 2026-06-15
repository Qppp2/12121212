//1

let str = "abcde3fgh";

let pos = -1;

for (let i = 0; i < str.length; i++) {
    if (str[i] >= "0" && str[i] <= "9") {
        pos = i;
        break;
    }
}

console.log(pos);


//2

let obj = {
    a: 1,
    b: 2,
    c: 3
};

let keys = Object.keys(obj);
let values = Object.values(obj);

console.log(keys);
console.log(values);


//3

let num = 123456;

let str2 = String(num);
let count = 0;

for (let i = 0; i < str.length; i++) {
    let digit = Number(str[i]);

    if (digit % 2 === 0) {
        count++;
    }
}

console.log(count);


//4

let str3 = "abcde";
let result = "";

for (let i = 0; i < str3.length; i++) {
    if (i % 2 === 0) {
        result += str3[i].toUpperCase();
    } else {
        result += str3[i];
    }
}

console.log(result);


//5

let str4 = "aaa bbb ccc";

let result2 = str4
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");

console.log(result);