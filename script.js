let title = "Проект без названия";
let screens = "Простые, Сложные, Интерактивные";
let screenPrice = 3.99;
let rollback = 71;
let fullPrice = 1000000000;
let adaptive = true;

alert("сообщение с любым текстом");
console.log("сообщение с любым текстом");

console.log(typeof title, typeof fullPrice, typeof adaptive);
console.log(screens.length);
console.log("Стоимость верстки экранов " + screenPrice + " рублей");
console.log("Стоимость разработки сайта " + fullPrice + " рублей");

screens = screens.toLowerCase().split(", ");
console.log(screens);

console.log("Процент отката посреднику за работу " + fullPrice * (rollback / 100));