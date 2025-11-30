//question 1
let x = Number("123");
console.log(x + 7);

//question 2
function checkValue(value) {
    if (!value) {
        console.log("invalid");
    } else {
        console.log("valid");
    }
}
checkValue(0);
checkValue("Hello");

//question 3
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    else {
        console.log(i);
    }
}
console.log("=========================");

//question 4
const numArray = [2, 4, 3, 6, 7, 0, 1, 5, 8, 9];
numArray.filter((num) => {
    if (num % 2 == 0 && num > 1) {
        console.log(num);
    }
    else {
        return 0;
    }
});

console.log("=========================");
//question 5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const newArr = [...arr1, ...arr2];
console.log(newArr);

console.log("=========================");
//question 6
function weekday(key) {
    switch (key) {
        case "1":
            return "sunday";
        case "2":
            return "monday";
        case "3":
            return "tuesday";
        case "4":
            return "wednesday";
        case "5":
            return "thursday";
        case "6":
            return "friday";
        case "7":
            return "saturday";

        default:
            return "invalid input";

    }
}
console.log(weekday("5"));
console.log("=========================");
//question 7
const names = ["ali", "omar", "ahmed", "sherif"];
names.map((name) => {
    console.log(name.length);
});

console.log("=========================");
//question 8
function checkdivisability(num) {
    if (num % 3 == 0 && num % 5 == 0) {
        console.log("divisible by both ");
    }
    else if (num % 3 == 0) {
        console.log("divisible by 3");
    }
    else if (num % 5 == 0) {
        console.log("divisible by 5");
    }
    else {
        console.log("not divisible by either");
    }
}
checkdivisability(15);
checkdivisability(9);
checkdivisability(10);
checkdivisability(7);
console.log("=========================");
//question 9
const square = ((a) => {
    return a * a;
});
console.log(square(3));
console.log("=========================");
//question 10

function formatString(name, age) {
    return `${name} is ${age} years old.`;
}
console.log(formatString("ali", 25));
console.log("=========================");
//question 11
function calculatesum(a, b, ...c) {
    let sum = a + b;
    for (let i of c) {
        sum += i;
    }
    return sum;
}
console.log(calculatesum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

console.log("===========================");
//question 12
async function delayedSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}
delayedSuccess().then((message) => {
    console.log(message);
});

await delayedSuccess("Success");
console.log("=========================");

//question 13
const numbers = [10, 5, 8, 20, 3];
function maxNumber() {
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }

    }
    console.log("Maximum number is: " + max);
}
maxNumber();
console.log("=========================");
//question 14
const object = { email: "user8@gmail.com", age: 80 }
function keys(obj) {
    return Object.keys(obj);
}
console.log(keys(object));
console.log("=========================");
//question 15
const string = "the quick brown fox";
let arrayy = [];
function splitString(str) {

    let arrayy = [];
    arrayy = str.split(" ");
    console.log(arrayy);
};
splitString(string); 