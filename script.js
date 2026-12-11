// Смена интересных фактов (DOM)let facts = [
    'Дымковские игрушки расписывают яркими геометрическими узорами.',
    'Богородские мастера делают подвижные фигурки из дерева.',
    'Матрёшка состоит из нескольких вложенных друг в друга кукол.'
]
let number = 0

function nextFact() {
    number++
    if (number == facts.length) {
        number = 0
    }
    document.getElementById('fact-text').textContent = facts[number]
}


if (localStorage.getItem('largeText') == 'yes') {
    document.body.classList.add('large-text')
}

function changeSize() {
    if (document.body.classList.contains('large-text')) {
        document.body.classList.remove('large-text')
        localStorage.setItem('largeText', 'no')
    } else {
        document.body.classList.add('large-text')
        localStorage.setItem('largeText', 'yes')
    }
}

function showPhoto(file, title) {
    document.getElementById('large-photo').src = file
    document.getElementById('large-photo').alt = title
    document.getElementById('photo-title').textContent = title
}

function sendForm() {
    alert('Форма заполнена! Это учебный сайт, данные не отправлены.')
    return false
}
