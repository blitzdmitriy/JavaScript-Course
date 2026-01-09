'use strict'

let title
let screens
let screenPrice
let adaptive
let rollback = 12;
let allServicePrices
let fullPrice
let servicePercentPrice
let service1 
let service2

const isNumber = function (num) {
    return !isNaN(parseFloat(num)) && isFinite(num)
}

const asking = function() {
    title = prompt("Как называется ваш проект?", "Калькулятор верстки");
    screens = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные");

    do {
        screenPrice = +prompt("Сколько будет стоить данная работа?");
    } while (!isNumber(screenPrice))

    adaptive = confirm("Нужен ли адаптив на сайте?");
}

const getAllServicePrices = function() {
    let sum = 0
    let servicePrice

    for (let i = 0; i < 2; i++) {

        if (i === 0) {
            service1 = prompt("Какой дополнительный тип услуги нужен?");
        } else if (i === 1){
            service2 = prompt("Какой дополнительный тип услуги нужен?");  
        }       
        do {
            servicePrice = +prompt("Сколько это будет стоить?");
        } while (!isNumber(servicePrice))

        sum += servicePrice;
    }

    return sum
} 

const showTypeOf = function(variable) {
    console.log(variable, typeof variable);    
}

const getRollbackMassage = function(price) {
    if (price >= 30000) return "Даем скидку в 10%"
    else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
    else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
    else if (price <= 0) return "Что то пошло не так"
}

function getFullPrice() {
    return screenPrice + allServicePrices    
}

const getTitle = function (str) {
    return str.trimStart()[0].toUpperCase() + str.trimStart().toLowerCase().slice(1)
}

const getServicePercentPrices = function() {
    return Math.ceil(fullPrice - fullPrice * (rollback / 100))  
}

asking()
allServicePrices = getAllServicePrices()
fullPrice = getFullPrice()
servicePercentPrice = getServicePercentPrices()
title = getTitle(title)
screens = screens.toLowerCase().split(", ");

showTypeOf(getTitle(title))
showTypeOf(fullPrice)
showTypeOf(adaptive)

console.log(...screens);
console.log(getRollbackMassage(fullPrice));
console.log("Итоговая стоимость за вычетом отката посреднику " + getServicePercentPrices() + " рублей");
