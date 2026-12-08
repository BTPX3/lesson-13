
console.log("1. Змінні різних типів");

// Число
let age = 20;

// Рядок
let name = "Олександр";

// Boolean
let isStudent = true;

// Масив
let numbers = ["1", "2", "3"];

// Об'єкт користувача
const user = {
    name: "Олександр",
    age: 20,
    city: "Одеса"
};

// Виведення значень і типів
console.log("Число:", age, "! Тип:", typeof age);
console.log("Рядок:", name, "| Тип:", typeof name);
console.log("Boolean:", isStudent, "| Тип:", typeof isStudent);
console.log("Масив:", numbers, "| Тип:", typeof numbers);
console.log("Чи є масив:", Array.isArray(numbers));
console.log("Об'єкт:", user, "| Тип:", typeof user);


console.log("2. Переприсвоєння та мутація");

// Переприсвоєння змінної
let number = 10;

console.log("змінна до зміни:", number);

number = 25;

console.log("змінна після переприсвоєння:", number);

// Зміна властивості об'єкта, оголошеного через const
const student = {
    name: "Іван",
    age: 18
};

console.log("Об'єкт до зміни:", student);

student.age = 19;

console.log("Об'єкт після зміни властивості:", student);

// const незмінна змінна,
// але дозволяє змінювати властивості об'єкта.


console.log("3. Форматування числа");

const price = 125.5;

const formattedPrice = price.toFixed(2);

console.log("Початкове число:", price);
console.log("Форматоване число:", formattedPrice);
console.log("Тип результату:", typeof formattedPrice);


console.log("4. Числові граничні випадки");

// Некоректне перетворення рядка на число
const invalid = Number("hello");

console.log("Результат перетворення:", invalid);
console.log("Чи є значення NaN:", Number.isNaN(invalid));

// Number і BigInt не можна безпосередньо додавати,
// оскільки це різні числові типи.
// Вираз Number + BigInt викликає TypeError.
// Для обчислення потрібно явно перетворити один тип на інший.


console.log("5. Арифметика BigInt");

let bigNumber = 123n;

console.log("BigInt до збільшення:", bigNumber);

bigNumber = bigNumber + 1n;

console.log("BigInt після збільшення:", bigNumber);
