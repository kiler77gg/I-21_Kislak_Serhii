//Ex 1
console.log("Завдання 1:");
for (let i = 1; i <=10; i++) {
    console.log(i);
}

//Ex 2
console.log("Завдання 2:");
let i = 10;
while (i >= 1) {
    console.log(i);
    i--;
}
console.log("Старт")

//Ex 3
console.log("Завдання 3:");
for (let j = 2; j <= 20; j += 2) {
    console.log(j);
}

//Ex 4
console.log("Завдання 4:");
let sum = 0;
for (let k = 1; k <= 10; k++) {
    sum += k;
}
console.log("Сума:" + sum);

//Ex 5
console.log("Завдання 5:");
for (let n = 1; n <= 10; n++) {
    console.log("5 x " + n + " = " + (5 * n));
}

//Ex 6
console.log("Завдання 6:");
let word = "JavaScript";
for (let m = 1; m <= 20; m++) {
    if (m === 6) {
        break;
    }
    console.log(m)
}