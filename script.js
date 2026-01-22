'use strict'

const books = document.querySelectorAll('.books .book')
const body = document.querySelector('body')
const book3Link = books[4].querySelector('h2 a')
const adv = document.querySelector('.adv')
const book2Content = books[0].querySelectorAll('ul li')
const book5Content = books[5].querySelectorAll('ul li')
const book6Content = books[2].querySelectorAll('ul li')
const chapter8 = document.createElement('li')



books[0].before(books[1])
books[5].after(books[4])
books[4].replaceWith(books[2])
books[0].after(books[4])

body.style.backgroundImage = 'url(./image/adv.jpg)'

book3Link.innerHTML = 'Книга 3. this и <b>Прототипы</b> Объектов'


book2Content[3].after(book2Content[6])
book2Content[6].after(book2Content[8])
book2Content[9].before(book2Content[7])
book2Content[9].after(book2Content[2])

book5Content[1].after(book5Content[9])
book5Content[4].after(book5Content[2])
book5Content[8].before(book5Content[5])

chapter8.innerHTML = '<b>Глава 8: За пределами ES6</b>'
book6Content[8].after(chapter8)

adv.remove()
