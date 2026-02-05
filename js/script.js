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

const cmsVariants = document.querySelector('.hidden-cms-variants')
const cmsCheckbox = document.querySelector('#cms-open')
const cmsSelect = document.querySelector('#cms-select')
const cmsOtherInput = document.querySelector('#cms-other-input')
const cmsOtherInputBlock = cmsVariants.querySelector('.main-controls__input')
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
    cmsPercent: 0,
    init: function () {
        this.addTitle()

        this.setStartButtonStyle()
        this.checkScreens(allScreens)

        rollbackRange.addEventListener('input', this.changeRollbackValue)
        element.addEventListener('change', this.checkScreens)
        startBtn.addEventListener('click', this.start)
        resetBtn.addEventListener('click', this.reset)
        screnBtnAdd.addEventListener('click', this.addScreenBlock)
        cmsCheckbox.addEventListener('click', this.toggleCms)
        cmsSelect.addEventListener('change', this.catchCmsValue)
    },
    addTitle: function () {
        document.title = title.textContent
    },
    toggleCms: function () {
        if (cmsCheckbox.checked) {
            cmsVariants.style.display = 'flex'
        } else {
            cmsVariants.style.display = 'none'
            cmsSelect.value = ''
            cmsOtherInputBlock.style.display = 'none'
        }
    },
    toggleCmsOtherInput: function () {
        if (cmsOtherInputBlock.style.display = 'none') {
            cmsOtherInputBlock.style.display = 'block'
        } else {
            cmsOtherInputBlock.style.display = 'none'
        }
    },
    catchCmsValue: function () {
        if (cmsSelect.value == 'other') {
            appData.toggleCmsOtherInput()
            cmsOtherInput.addEventListener('change', () => {
                appData.cmsPercent = +cmsOtherInput.value
            })
        } else {
            cmsOtherInputBlock.style.display = 'none'
            appData.cmsPercent = +cmsSelect.value
        }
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
    toggleAllScreens: function () {

        allScreens.forEach(screen => {
            const select = screen.querySelector('select')
            const input = screen.querySelector('input')
            if (select.disabled) {
                select.removeAttribute('disabled')
                select.value = ''
            } else {
                select.setAttribute('disabled', '')
            }
            if (input.disabled) {
                input.removeAttribute('disabled')
                input.value = ''
            } else {
                input.setAttribute('disabled', '')
            }


        })

    },



    changeRollbackValue: function () {
        rollbackRangeValue.textContent = rollbackRange.value + '%'
        appData.rollback = rollbackRange.value
        console.log(appData.rollback, appData.fullPrice, appData.servicePricesPercent);

        appData.servicePercentPrice = Math.ceil(appData.fullPrice + appData.fullPrice * (appData.rollback / 100))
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
        appData.toggleAllScreens()
        appData.toggleStartResetBtns()
    },

    reset: function () {
        appData.resetScreens()
        appData.resetServices()
        appData.resetRollbackRange()
        appData.resetResults()
        appData.resetCms()
        appData.resetVars()

        appData.toggleStartResetBtns()
    },

    resetCms: function () {
        cmsOtherInputBlock.style.display = 'none'
        cmsSelect.value = ''
        cmsCheckbox.checked = false
        cmsVariants.style.display = 'none'
    },

    resetScreens: function () {
        [...allScreens].slice(1).forEach(screen => {
            screen.remove()
        })
        appData.toggleAllScreens()
    },

    resetServices: function () {
        const checkboxes = document.querySelectorAll('.other-items input[type=checkbox]')

        checkboxes.forEach(check => {
            check.checked = false
        })
    },

    resetRollbackRange: function () {
        rollbackRange.value = 0
        rollbackRangeValue.textContent = '0%'
    },

    resetResults: function () {
        layoutPrice.value = 0
        screensQnt.value = 0
        allServicePrices.value = 0
        fullPrice.value = 0
        servicePercentPrice.value = 0
    },

    resetVars: function () {
        this.screens = []
        this.countOfScreens = 0
        this.screenPrice = 0
        this.rollback = 0
        this.servicePricesPercent = 0
        this.servicePricesNumber = 0
        this.fullPrice = 0
        this.servicePercentPrice = 0
        this.servicesPercent = {}
        this.servicesNumber = {}
    },

    showResult: function () {
        layoutPrice.value = this.screenPrice
        screensQnt.value = this.countOfScreens
        allServicePrices.value = this.servicePricesNumber + this.servicePricesPercent
        fullPrice.value = this.fullPrice
        servicePercentPrice.value = this.servicePercentPrice
    },
    toggleStartResetBtns: function () {
        if (startBtn.style.display === 'none') {
            startBtn.style.display = 'flex'
            resetBtn.style.display = 'none'
        } else {
            startBtn.style.display = 'none'
            resetBtn.style.display = 'flex'
        }

    },
    addPrices: function () {
        this.screenPrice = this.screens.reduce((sum, screen) => {
            return sum + screen.price
        }, 0)

        this.countOfScreens = this.screens.reduce((sum, screen) => {
            return sum + screen.count
        }, 0)

        for (let key in this.servicesNumber) {
            this.servicePricesNumber += this.servicesNumber[key]
        }

        
        for (let key in this.servicesPercent) {
            this.servicePricesPercent += this.screenPrice * (this.servicesPercent[key] / 100)
        }

        this.fullPrice = +this.screenPrice + this.servicePricesNumber + this.servicePricesPercent
        this.fullPrice += this.fullPrice * (this.cmsPercent / 100)

        this.servicePercentPrice = Math.ceil(this.fullPrice + this.fullPrice * (this.rollback / 100))

    },
    addScreens: function () {

        allScreens.forEach((screen, index) => {
            const select = screen.querySelector('select')
            const input = screen.querySelector('input')
            const selectName = select.options[select.selectedIndex].textContent

            this.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value,
                count: +input.value

            })


        })

    },
    addServices: function () {
        otherPercent.forEach(item => {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')

            if (check.checked) {
                this.servicesPercent[label.textContent] = +input.value
            }
        })

        otherNumber.forEach(item => {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')

            if (check.checked) {
                this.servicesNumber[label.textContent] = +input.value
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