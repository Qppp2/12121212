//1

let text = '023m0df0dfg0';
let positions = []; 
for (let i = 0; i < text.length; i++) {
    if (text[i] === '0') {
        positions.push(i); 
    }
}

console.log(positions); 


//2

let str = 'abcdefg';
let result = '';

for (let i = 0; i < str.length; i++) {
    if ((i + 1) % 3 !== 0) {
        result += str[i];
    }
}

console.log(result);


//3

let arr = [1, 2, 3, 4, 5, 6];

let evenSum = 0;
let oddSum = 0;

for (let num of arr) {
    if (num % 2 === 0) {
        evenSum += num;
    } else {
        oddSum += num;
    }
}

console.log("Сумма четных элементов:", evenSum);
console.log("Сумма нечетных элементов:", oddSum);

if (oddSum !== 0) {
    console.log("Результат деления:", evenSum / oddSum);
} else {
    console.log("Ошибка: деление на ноль");
}