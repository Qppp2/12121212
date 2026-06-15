//1

let arr = [];

for (let i = 0; i < 10; i++) { // 10 случайных чисел
    arr.push(Math.floor(Math.random() * 100) + 1);
}

console.log(arr);


//2

let num = 12345;

let str = String(num);

for (let i = str.length - 1; i >= 0; i--) {
    console.log(str[i]);
}


//3

let arr2= [1, 2, 3, 4, 5, 6];

for (let i = 0; i < arr.length; i += 2) {
    console.log([arr[i], arr[i + 1]]);
}


//4

let arr3 = [1, 2, 3];
let arr4 = [4, 5, 6];

let result = arr3.concat(arr4);

console.log(result);