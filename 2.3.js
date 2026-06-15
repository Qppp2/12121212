//1

let word1 = "Арбуз";
let word2 = "зебра";

// Получаем последний символ первого слова и первый символ второго
if (word1.at(-1) === word2.at(0)) {
    console.log("Буквы совпадают");
} else {
    console.log("Буквы не совпадают");
}


//2

let text = "1020304050";
let index = text.split('0', 3).join('0').length;

console.log(text.split('0')[3] !== undefined ? index : "Третьего нуля нет");


//3

let str = '12,34,56';
let parts = str.split(',');
let sum = Number(parts[0]) + Number(parts[1]) + Number(parts[2]);

console.log("Сумма чисел:", sum);


//4

let dateStr = '2025-12-31';
let parts = dateStr.split('-');
let dateObj = {
    year: parts[0],
    month: parts[1],
    day: parts[2]
};

console.log(dateObj);
