'use strict'

let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?");
let screenPrice = +prompt("Сколько будет стоить данная работа?");
let adaptive = confirm("Нужен ли адаптив на сайте?");

let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = +prompt("Сколько это будет стоить?");
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = +prompt("Сколько это будет стоить?");

let rollback = 12;

const showTypeOf = function(variable) {
    console.log(variable, typeof variable);    
}

const getRollbackMassage = function(price) {
    if (price >= 30000) return "Даем скидку в 10%"
    else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
    else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
    else if (price <= 0) return "Что то пошло не так"
}

const getAllServicePrices = function() {
    return servicePrice1 + servicePrice2
} 
let allServicePrices = getAllServicePrices()

function getFullPrice() {
    return screenPrice + allServicePrices    
}
let fullPrice = getFullPrice()

const getTitle = function (str) {
    return str.trimStart()[0].toUpperCase() + str.trimStart().toLowerCase().slice(1)
}

const getServicePercentPrices = function() {
    return Math.ceil(fullPrice - fullPrice * (rollback / 100))  
}
let servicePercentPrice = getServicePercentPrices()

showTypeOf(getTitle(title))
showTypeOf(fullPrice)
showTypeOf(adaptive)

screens = screens.toLowerCase().split(", ");

console.log(...screens);
console.log(getRollbackMassage(fullPrice));
console.log("Итоговая стоимость за вычетом отката посреднику " + getServicePercentPrices() + " рублей");
