//1

let arr = [];

for (let i = 1; i <= 10; i++) {
    arr.push(i);
}

console.log(arr);


//2

let arr2 = [];

for (let i = 2, j = 0; i <= 100; i += 2, j++) {
    arr[j] = i;
}

console.log(arr);


//3

let arr3 = [1.456, 2.125, 3.32, 4.1, 5.34];

for (let i = 0; i < arr.length; i++) {
    arr[i] = Number(arr[i].toFixed(1));
}

console.log(arr);