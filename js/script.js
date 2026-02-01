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

const element = document.querySelector('.element')

const appData = {
    title: '',
    screens: [],
    countOfScreens: 0,
    screenPrice: 0,
    adaptive: true,
    rollback: 0,
    servicePricesPercent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    servicesPercent: {},
    servicesNumber: {},
    init: function () {
        this.addTitle()

        this.setStartButtonStyle()
        this.checkScreens(allScreens)

        rollbackRange.addEventListener('input', appData.changeRollbackValue)
        element.addEventListener('change', appData.checkScreens)
        startBtn.addEventListener('click', this.start)
        screnBtnAdd.addEventListener('click', this.addScreenBlock)
    },
    addTitle: function () {
        document.title = title.textContent
    },
    checkScreens: function () {
        const select = element.querySelectorAll('select')
        const input = element.querySelectorAll('input')
        const allFields = [...select, ...input];
        let f = 0
        
        allFields.forEach(field => {
            if (!field.value) {
                f = 1
            }
        })
        if (f == 0) {
            startBtn.removeAttribute('disabled')
            startBtn.style.opacity = '100%'
            startBtn.style.pointerEvents = 'auto'
        } else {
            appData.setStartButtonStyle()
        }
    },
    changeRollbackValue: function () {
        rollbackRangeValue.textContent = rollbackRange.value + '%'
        appData.rollback = rollbackRange.value
        appData.addPrices()
        servicePercentPrice.value = appData.servicePercentPrice
        
    },
    setStartButtonStyle: function () {
        startBtn.setAttribute('disabled', '')
        startBtn.style.opacity = '50%'
        startBtn.style.pointerEvents = 'none'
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
        screensQnt.value = appData.countOfScreens
        allServicePrices.value = appData.servicePricesNumber + appData.servicePricesPercent
        fullPrice.value = appData.fullPrice
        servicePercentPrice.value = appData.servicePercentPrice
    },
    addPrices: function () {
        appData.screenPrice = appData.screens.reduce((sum, screen) => {
            return sum + screen.price
        }, 0)

        appData.countOfScreens = appData.screens.reduce((sum, screen) => {
            return sum + screen.count
        }, 0)

        for (let key in appData.servicesNumber) {
            appData.servicePricesNumber += appData.servicesNumber[key]
        }

        for (let key in appData.servicesPercent) {
            appData.servicePricesPercent += appData.screenPrice * (appData.servicesPercent[key] / 100)
        }

        appData.fullPrice = +appData.screenPrice + appData.servicePricesNumber + appData.servicePricesPercent
        
        appData.servicePercentPrice = Math.ceil(appData.fullPrice + appData.fullPrice * (appData.rollback / 100))
    },
    addScreens: function () {

        allScreens.forEach(function (screen, index) {
            const select = screen.querySelector('select')
            const input = screen.querySelector('input')
            const selectName = select.options[select.selectedIndex].textContent

            appData.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value,
                count: +input.value
            })
        })

    },
    addServices: function () {
        otherPercent.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')

            if (check.checked) {
                appData.servicesPercent[label.textContent] = +input.value
            }
        })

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
        const cloneScreen = allScreens[0].cloneNode(true)

        cloneScreen.querySelector('input').value = ''
        appData.setStartButtonStyle()

        allScreens[allScreens.length - 1].after(cloneScreen)
        allScreens = document.querySelectorAll('.screen')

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