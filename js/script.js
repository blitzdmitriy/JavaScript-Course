'use strict'

const title = document.getElementsByTagName('h1')[0]
const screnBtnAdd = document.querySelector('.screen-btn')
const otherPercent = document.querySelectorAll('.other-items.percent')
const otherNumber = document.querySelectorAll('.other-items.number')

const startBtn = document.getElementsByClassName('handler_btn')[0]
const resetBtn = document.getElementsByClassName('handler_btn')[1]

const rollbackRange = document.querySelector('.rollback input[type="range"]')
const rollbackRangeValue = document.querySelector('.rollback span.range-value')

const layoutPrice = document.getElementsByClassName('total-input')[0]
const screensQnt = document.getElementsByClassName('total-input')[1]
const allServicePrices = document.getElementsByClassName('total-input')[2]
const fullPrice = document.getElementsByClassName('total-input')[3]
const servicePercentPrice = document.getElementsByClassName('total-input')[4]

let allScreens = document.querySelectorAll('.screen')


const appData = {
    title: '',
    screens: [],
    screenPrice: 0,
    adaptive: true,
    rollback: 12,
    servicePricesPercent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    servicesPercent: {},
    servicesNumber: {},
    init: function () {
        this.addTitle()
        startBtn.addEventListener('click', this.start)
        screnBtnAdd.addEventListener('click', this.addScreenBlock)
    },
    addTitle: function () {
        document.title = title.textContent
    },
    start: function () {
        appData.addScreens()
        appData.addServices()

        appData.addPrices()
        // this.getServicePercentPrices()
        // this.logger()
        appData.showResult()
    },
    showResult: function () {
        layoutPrice.value = appData.screenPrice
        allServicePrices.value = appData.servicePricesNumber + appData.servicePricesPercent
        fullPrice.value = appData.fullPrice
    },
    addPrices: function () {
        appData.screenPrice = appData.screens.reduce((sum, screen) => {
            return sum + screen.price
        }, 0)

        for (let key in appData.servicesNumber) {
            appData.servicePricesNumber += appData.servicesNumber[key]
        }

        for (let key in appData.servicesPercent) {
            appData.servicePricesPercent += appData.screenPrice * (appData.servicesPercent[key] / 100)
        }

        appData.fullPrice = +appData.screenPrice + appData.servicePricesNumber + appData.servicePricesPercent
    },
    addScreens: function () {
        allScreens = document.querySelectorAll('.screen')

        allScreens.forEach(function (screen, index) {
            const select = screen.querySelector('select')
            const input = screen.querySelector('input')
            const selectName = select.options[select.selectedIndex].textContent

            appData.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value
            })
        })
        console.log(this.screens);
         
    },
    addServices: function() {
        otherPercent.forEach(function(item) {
            const check = item.querySelector('input[type=checkbox]') 
            const label = item.querySelector('label') 
            const input = item.querySelector('input[type=text]') 

            if (check.checked) {
                appData.servicesPercent[label.textContent] = +input.value
            }
        })
        console.log(appData.servicesPercent);
        
        otherNumber.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')

            if (check.checked) {
                appData.servicesNumber[label.textContent] = +input.value
            }
        })
    },
    addScreenBlock: function () {
        allScreens = document.querySelectorAll('.screen')
        const cloneScreen = allScreens[0].cloneNode(true)

        allScreens[allScreens.length - 1].after(cloneScreen)
    },
    getRollbackMassage: function (price) {
        if (price >= 30000) return "Даем скидку в 10%"
        else if (price >= 15000 && price < 30000) return "Даем скидку в 5%"
        else if (price < 15000 && price > 0) return "Скидка не предусмотрена"
        else if (price <= 0) return "Что то пошло не так"
    },
    getServicePercentPrices: function () {
        this.servicePercentPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100))
    },
    logger: function () {
        console.log(this.fullPrice);
        console.log(this.servicePercentPrice);
        for (let el in this) {
            console.log(el);
            console.log(this[el]);
        }
        console.log(this.screens);
    }
}

appData.init()