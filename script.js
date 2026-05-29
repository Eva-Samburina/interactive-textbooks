// ==========================================
// БЛОК 1: Текстовий годинник
// ==========================================
function runClock() {
    let clock = document.getElementById('top-clock');
    clock.innerText = new Date().toLocaleTimeString();
}
runClock(); 
setInterval(runClock, 1000); 

// ==========================================
// БЛОК 1: Зміна розміру всіх <p> на 15px
// ==========================================
function normalizeParagraphs() {
    let pars = document.getElementsByTagName('p');
    for (let i = 0; i < pars.length; i++) {
        pars[i].setAttribute('style', 'font-size: 15px; color: #333;');
    }
}

function resetParagraphs() {
    let pars = document.getElementsByTagName('p');
    for (let i = 0; i < pars.length; i++) {
        pars[i].removeAttribute('style'); 
    }
}

// ==========================================
// БЛОК 1: Функція з двома аргументами (текст та розмір)
// ==========================================
function customizeSnippet(textHTML, newSize) {
    let snippet = document.getElementById('demo-text');
    snippet.innerText = textHTML; 
    snippet.style.fontSize = newSize; 
}

function resetSnippet() {
    let snippet = document.getElementById('demo-text');
    snippet.style.fontSize = ''; 
}

// ==========================================
// БЛОК 1: Літаючий баг
// ==========================================
let bug = document.getElementById('flying-bug');
setInterval(function() {
    let topPos = Math.floor(Math.random() * (window.innerHeight - 50));
    let leftPos = Math.floor(Math.random() * (window.innerWidth - 50));
    
    bug.style.top = topPos + 'px';
    bug.style.left = leftPos + 'px';
}, 1500); 

// ==========================================
// БЛОК 1: Поступове витирання таймером
// ==========================================
function fadeOutHint() {
    let box = document.getElementById('hint-box');
    let opacity = 1.0;
    
    let fadeTimer = setInterval(function() {
        opacity -= 0.1;
        box.style.opacity = opacity;
        
        if (opacity <= 0) {
            clearInterval(fadeTimer); 
            box.style.display = 'none'; 
            
            setTimeout(resetHint, 15000);
        }
    }, 50); 
}

function resetHint() {
    let box = document.getElementById('hint-box');
    box.style.display = 'block'; 
    box.style.opacity = 1.0;     
}


// ==========================================
// БЛОК 2: Координати мишки та клавіатура
// ==========================================
let trackerBox = document.getElementById('tracker-box');
let currentMouseX = 0;
let currentMouseY = 0;
let currentKey = 'немає';

document.addEventListener('mousemove', function(event) {
    currentMouseX = event.clientX;
    currentMouseY = event.clientY;
    updateTracker();
});

document.addEventListener('keydown', function(event) {
    currentKey = event.code; 
    updateTracker();
});

function updateTracker() {
    trackerBox.innerHTML = `Рухай мишкою та натискай клавіші!<br>Координати: X=${currentMouseX}, Y=${currentMouseY} | Клавіша: ${currentKey}`;
}

// ==========================================
// БЛОК 2: Спливаюча підказка (розумна)
// ==========================================
let tooltipBtn = document.getElementById('tooltip-btn');
let tooltip = document.getElementById('smart-tooltip');

tooltipBtn.addEventListener('click', function(event) {
    event.stopPropagation(); 
    tooltip.style.display = 'block'; 
    
    let btnRect = tooltipBtn.getBoundingClientRect();
    let tooltipRect = tooltip.getBoundingClientRect();
    
    let topPos = btnRect.bottom + window.scrollY + 5; 
    let leftPos = btnRect.left + window.scrollX;

    if (leftPos + tooltipRect.width > window.innerWidth) {
        leftPos = window.innerWidth - tooltipRect.width - 20; 
    }

    tooltip.style.top = topPos + 'px';
    tooltip.style.left = leftPos + 'px';
});

document.addEventListener('click', function(event) {
    if (event.target !== tooltip && event.target !== tooltipBtn) {
        tooltip.style.display = 'none';
    }
});

// ==========================================
// БЛОК 2: Розмір тексту A+/A- та Cookie
// ==========================================
let cookieText = document.getElementById('cookie-text');
let currentFontSize = 16; 

function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}

window.addEventListener('load', function() {
    let savedSize = getCookie('userFontSize');
    if (savedSize) {
        currentFontSize = parseInt(savedSize);
        cookieText.style.fontSize = currentFontSize + 'px';
    }
});

function changeFontSize(step) {
    currentFontSize += step;
    cookieText.style.fontSize = currentFontSize + 'px';
    
    let date = new Date();
    date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
    document.cookie = `userFontSize=${currentFontSize}; expires=${date.toUTCString()}; path=/`;
}

// ==========================================
// БЛОК 2: Календар (Проста таблиця)
// ==========================================
function createCalendar(elem, year, month) {
    let mon = month - 1; 
    let d = new Date(year, mon);
    
    let table = '<table><tr><th>Пн</th><th>Вв</th><th>Ср</th><th>Чт</th><th>Пт</th><th>Сб</th><th>Нд</th></tr><tr>';

    for (let i = 0; i < getDay(d); i++) {
        table += '<td></td>';
    }

    while (d.getMonth() == mon) {
        table += '<td>' + d.getDate() + '</td>';
        if (getDay(d) % 7 == 6) { 
            table += '</tr><tr>';
        }
        d.setDate(d.getDate() + 1);
    }

    if (getDay(d) != 0) {
        for (let i = getDay(d); i < 7; i++) {
            table += '<td></td>';
        }
    }

    table += '</tr></table>';
    elem.innerHTML = table;
}

function getDay(date) {
    let day = date.getDay();
    if (day == 0) day = 7;
    return day - 1;
}

let calContainer = document.getElementById('calendar-container');
let today = new Date();
createCalendar(calContainer, today.getFullYear(), today.getMonth() + 1);

// ==========================================
// БЛОК 3: Інформація про браузер (за кнопкою)
// ==========================================
function showBrowserInfo() {
    let refInfo = document.referrer;
    
    // Якщо рядок порожній (відкрили файл напряму або просто оновили сторінку)
    if (refInfo === "") {
        refInfo = "Прямий перехід (або локальний файл)";
    }
    
    document.getElementById('referrer-info').innerText = refInfo;
    document.getElementById('browser-info').innerText = navigator.userAgent;
}

// ==========================================
// БЛОК 3: Повідомлення, що самознищується (Таймер)
// ==========================================
let timeLeft = 10;
let countdownTimer;

function startCountdown() {
    let windowBox = document.getElementById('countdown-window');
    let timerText = document.getElementById('timer-text');
    
    countdownTimer = setInterval(function() {
        timeLeft--;
        timerText.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(countdownTimer);
            windowBox.style.display = 'none'; // Секрет зникає
        }
    }, 1000); 
}

// Повернення вікна з секретом
function resetCountdown() {
    clearInterval(countdownTimer); 
    timeLeft = 10;
    document.getElementById('timer-text').innerText = timeLeft;
    document.getElementById('countdown-window').style.display = 'block';
    startCountdown(); 
}

// Запускаємо відлік секрету одразу при завантаженні сторінки
startCountdown();
