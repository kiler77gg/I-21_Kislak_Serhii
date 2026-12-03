//Ex 1
{
    let colors = ["Red", "Green", "Blue", "Yellow", "Black"];
    console.log("Ex 1")
    console.log(colors)
    console.log("Перший елемент:", colors[0]);
    console.log("Третій елемент:", colors[2]);
    console.log("Останній елемент:", colors[colors.lenght - 1]);
    console.log("Кільксть елементів:", colors.lenght);
}

//Ex 2
{
    let numbers = [10, 20, 30, 40, 50];
    numbers[0] = 100;
    numbers[2] = 300;
    console.log("Ex 2");
    console.log(numbers);
}

//Ex 3
{
    let fruits = ["Apple", "Banana","Orange"];
    console.log("Ex 3");
    fruits.push("Kiwi");
    console.log("Після push:", fruits);
    fruits.unshift("Mango");
    console.log("Після unshift:", fruits);
    fruits.pop();
    console.log("Після pop:", fruits);
    fruits.shift();
    console.log("Після shift:", fruits);
}

//Ex 4
{
    let number = [5, 10, 15, 20, 25];
    let sum = 0;
    console.log("Ex 4");
    for (let number of numbers) {
        console.log(number);
        sum += numberr;
    }
    
    console.log("Сума:", sum);
}

//Ex 5
{
    let student = {
        name: "Олександр",
        surname: "Шевченко",
        age: 18,
        group: "KH-21",
        isStudent: true
    };

    console.log("Ex 5");
    console.log(student);
    console.log("Ім'я:", student.name);
    console.log("Прізвище:", student.surname);
    console.log("Вік:", student.age);
    console.log("Група:", student.group);
    console.log("Студент:", student.isStudent);
}

//Ex 6
{
    let phone = {
        brand: "Apple",
        model: "iPhone 15",
        price: 30000
    };

    phone.model = "iPhone 16";
    phone.price = 35000;
    phone.color = "Black";
    phone.memory = 256;
    delete phone.price;

    console.log("Ex 6");
    console.log(phone);
}

//Ex 7
{
    let products = [
        { name: "Laptop", price: 25000 },
        { name: "Phone", price: 15000 },
        { name: "Monitor", price: 8000 }
    ];
    
    console.log("Ex 7");
    for (let product of products) {
        console.log(`${product.name} - $
            {product.price} грн`);
    }
}
// ---ВИСНОВОК---
// У ході практичної роботи я навчився створювати масиви та об'єкти в JavaScript.