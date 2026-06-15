//1
let number = -5;  

if (number < 0) {
    console.log("Число отрицательное");
} else if (number > 0) {
    console.log("Число положительное");
} else {
    console.log("Число равно нулю");
}

//2
let str = "asd";
console.log (str.length);


//3
let str2 = "asd";
console.log(str2.at(-1));


//4
let number2 = 8;

if (number2 % 2 === 0) {
    console.log("Число четное");
} else {
    console.log("Число нечетное");
}


//5
let word1 = "Яблоко";
let word2 = "ягода";

if (word1[0] === word2[0]) {
    console.log("Первые буквы совпадают");
} else {
    console.log("Первые буквы не совпадают");
}

if (word1[0].toLowerCase() === word2[0].toLowerCase()) {
    console.log("Первые буквы совпадают");
} else {
    console.log("Первые буквы не совпадают");
}



