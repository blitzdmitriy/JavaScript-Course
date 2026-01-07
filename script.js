let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?");
let screenPrice = prompt("Сколько будет стоить данная работа?");
let rollback = 12;
let adaptive = confirm("Нужен ли адаптив на сайте?");

let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = prompt("Сколько это будет стоить?");
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = prompt("Сколько это будет стоить?");

let fullPrice = +screenPrice + +servicePrice1 + +servicePrice2;
let servicePercentPrice = Math.ceil(fullPrice - fullPrice * (rollback / 100))


alert("сообщение с любым текстом");
console.log("сообщение с любым текстом");

console.log(typeof title, typeof fullPrice, typeof adaptive);
console.log(screens.length);
console.log("Стоимость верстки экранов " + screenPrice + " рублей");
console.log("Стоимость разработки сайта " + fullPrice + " рублей");

screens = screens.toLowerCase().split(", ");
console.log(screens);

console.log("Процент отката посреднику за работу " + fullPrice * (rollback / 100));
console.log("Итоговая стоимость за вычетом отката посреднику " + servicePercentPrice);

if (fullPrice => 30000) console.log("Даем скидку в 10%")
else if (fullPrice => 15000 && fullPrice < 30000) console.log("Даем скидку в 5%")
else if (fullPrice < 15000 && fullPrice > 0) console.log("Скидка не предусмотрена")
else if (fullPrice <= 0) console.log("Что то пошло не так")

;


