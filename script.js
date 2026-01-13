'use strict'

const appData = {
    title: '',
    screens: '',
    screenPrice: 0,
    adaptive: true,
    rollback: 12,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    service1: '',
    service2: '',

    asking: function () {
        appData.title = prompt("Как называется ваш проект?", "Калькулятор верстки");
        appData.screens = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные");

        do {
            appData.screenPrice = prompt("Сколько будет стоить данная работа?");
        } while (!isNumber(appData.screenPrice))

        appData.adaptive = confirm("Нужен ли адаптив на сайте?");
    }
}

const isNumber = function (num) {
    return !isNaN(parseFloat(num)) && isFinite(num)
}



const getAllServicePrices = function () {
    let sum = 0
    let servicePrice

    for (let i = 0; i < 2; i++) {

        if (i === 0) {
            appData.service1 = prompt("Какой дополнительный тип услуги нужен?");
        } else if (i === 1) {
            appData.service2 = prompt("Какой дополнительный тип услуги нужен?");
        }
        do {
            servicePrice = prompt("Сколько это будет стоить?");
        } while (!isNumber(servicePrice))

        sum += +servicePrice;
    }

    return sum
}



const getRollbackMassage = function (price) {
    if (price >= 30000) return "Даем скидку в 10%"
    else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
    else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
    else if (price <= 0) return "Что то пошло не так"
}

function getFullPrice() {
    return +appData.screenPrice + appData.allServicePrices
}

const getTitle = function (str) {
    return str.trimStart()[0].toUpperCase() + str.trimStart().toLowerCase().slice(1)
}

const getServicePercentPrices = function () {
    return Math.ceil(appData.fullPrice - appData.fullPrice * (appData.rollback / 100))
}

appData.asking()
appData.allServicePrices = getAllServicePrices()
appData.fullPrice = getFullPrice()
appData.servicePercentPrice = getServicePercentPrices()
appData.title = getTitle(appData.title)
appData.screens = appData.screens.toLowerCase().split(", ");

console.log(appData.fullPrice);
console.log(appData.servicePercentPrice);

