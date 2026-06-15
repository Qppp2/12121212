//1

let text = "Привет"; 

if (text.length > 1) {
    console.log(text.at(-2));
} else {
    console.log("В строке слишком мало символов");
}

//2

let num1 = 15; 
let num2 = 5;
if (num1 % num2 === 0) {
    console.log(`Число ${num1} делится на ${num2} без остатка`);
} else {
    console.log(`Число ${num1} не делится на ${num2} без остатка. Остаток: ${num1 % num2}`);
}


