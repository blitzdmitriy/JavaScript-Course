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
        this.title = prompt("Как называется ваш проект?", "Калькулятор верстки");
        this.screens = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные");

        do {
            this.screenPrice = prompt("Сколько будет стоить данная работа?");
        } while (!this.isNumber(this.screenPrice))

        this.adaptive = confirm("Нужен ли адаптив на сайте?");
    },
    isNumber: function (num) {
        return !isNaN(parseFloat(num)) && isFinite(num)
    },
    getAllServicePrices: function () {
        let sum = 0
        let servicePrice

        for (let i = 0; i < 2; i++) {

            if (i === 0) {
                this.service1 = prompt("Какой дополнительный тип услуги нужен?");
            } else if (i === 1) {
                this.service2 = prompt("Какой дополнительный тип услуги нужен?");
            }
            do {
                servicePrice = prompt("Сколько это будет стоить?");
            } while (!this.isNumber(servicePrice))

            sum += +servicePrice;
        }

        return sum
    },
    getRollbackMassage: function (price) {
        if (price >= 30000) return "Даем скидку в 10%"
        else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
        else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
        else if (price <= 0) return "Что то пошло не так"
    },
    getFullPrice: function () {
        return +this.screenPrice + this.allServicePrices
    },
    getTitle: function (str) {
        return str.trimStart()[0].toUpperCase() + str.trimStart().toLowerCase().slice(1)
    },
    getServicePercentPrices: function () {
        return Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100))
    },
    start: function () {
        this.asking()
        this.allServicePrices = this.getAllServicePrices()
        this.fullPrice = this.getFullPrice()
        this.servicePercentPrice = this.getServicePercentPrices()
        this.title = this.getTitle(this.title)
        this.screens = this.screens.toLowerCase().split(", ");
        this.logger()
    },
    logger: function() {
        console.log(this.fullPrice);
        console.log(this.servicePercentPrice);
        for (let el in this) {
            console.log(el);
            console.log(this[el]);
        }
    }
}

appData.start()
