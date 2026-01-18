'use strict'

const title = document.getElementsByTagName('h1')[0]
const handlerBtns = document.getElementsByClassName('handler_btn')
const screnBtnAdd = document.querySelector('.screen-btn')
const otherPercent = document.querySelectorAll('.other-items.percent')
const otherNumber = document.querySelectorAll('.other-items.number')
const rollbackRange = document.querySelector('.rollback input[type="range"]')
const rollbackRangeValue = document.querySelector('.rollback span.range-value')
const layoutPrice = document.getElementsByClassName('total-input')[0]
const screensQnt = document.getElementsByClassName('total-input')[1]
const allServicePrices = document.getElementsByClassName('total-input')[2]
const fullPrice = document.getElementsByClassName('total-input')[3]
const servicePercentPrice = document.getElementsByClassName('total-input')[4]
let allScreens = document.querySelectorAll('screen')




// const appData = {
//     title: '',
//     screens: [],
//     screenPrice: 0,
//     adaptive: true,
//     rollback: 12,
//     allServicePrices: 0,
//     fullPrice: 0,
//     servicePercentPrice: 0,
//     services: {},

//     start: function () {
//         this.asking()
//         this.addPrices()
//         this.getFullPrice()
//         this.getServicePercentPrices()
//         this.getTitle(this.title)
//         this.logger()
//     },
//     asking: function () {
//         do {
//             this.title = prompt("Как называется ваш проект?", "Калькулятор верстки");
//         } while (!this.isString(this.title))


//         for (let i = 0; i < 2; i++) {
//             let name
//             let price = 0
//             do {
//                 name = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные");
//             } while (!this.isString(name))


//             do {
//                 price = prompt("Сколько будет стоить данная работа?");
//             } while (!this.isNumber(price))

//             this.screens.push({ id: i, name: name, price: +price })
//         }

//         for (let i = 0; i < 2; i++) {
//             let name
//             let price = 0

//             do {
//                 name = prompt("Какой дополнительный тип услуги нужен?");
//             } while (!this.isString(name))
//             name = `Услуга ${i + 1} ` + name

//             do {
//                 price = prompt("Сколько это будет стоить?");
//             } while (!this.isNumber(price))

//             this.services[name] = +price
//         }

//         this.adaptive = confirm("Нужен ли адаптив на сайте?");
//     },
//     addPrices: function () {
//         this.screenPrice = this.screens.reduce((sum, screen) => {
//             return sum + screen.price
//         }, 0)

//         for (let key in this.services) {
//             this.allServicePrices += this.services[key]
//         }
//     },
//     isNumber: function (num) {
//         return !isNaN(parseFloat(num)) && isFinite(num)
//     },

//     isString: function (str) {
//         return isNaN(+str)
//     },
//     getRollbackMassage: function (price) {
//         if (price >= 30000) return "Даем скидку в 10%"
//         else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
//         else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
//         else if (price <= 0) return "Что то пошло не так"
//     },
//     getFullPrice: function () {
//         this.fullPrice = +this.screenPrice + this.allServicePrices
//     },
//     getTitle: function (str) {
//         this.title = str.trimStart()[0].toUpperCase() + str.trimStart().toLowerCase().slice(1)
//     },
//     getServicePercentPrices: function () {
//         this.servicePercentPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100))
//     },
//     logger: function () {
//         console.log(this.fullPrice);
//         console.log(this.servicePercentPrice);
//         for (let el in this) {
//             console.log(el);
//             console.log(this[el]);
//         }
//         console.log(this.screens);
//     }
// }

// appData.start()