const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const clipboardBtn = document.getElementById('clipboard');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

generateBtn.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
    updateStrength(length, hasLower, hasUpper, hasNumber, hasSymbol);
});

clipboardBtn.addEventListener('click', () => {
    const password = resultEl.innerText;
    
    if (!password) return;

    navigator.clipboard.writeText(password);
    alert('Mot de passe copié !');
});

function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    
    const typesCount = lower + upper + number + symbol;
    
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(
        item => Object.values(item)[0]
    );
    
    if (typesCount === 0) {
        return '';
    }

    for (let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }

    const finalPassword = generatedPassword.slice(0, length);
    return finalPassword;
}

function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.';
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function updateStrength(length, lower, upper, num, sym) {
    let score = 0;
    if(length > 8) score++;
    if(length >= 12) score++;
    if(upper && lower) score++;
    if(num) score++;
    if(sym) score++;

    const bar = document.getElementById('strength-bar');
    const text = document.getElementById('strength-text');

    if (length === 0) {
        bar.style.width = '0%';
        text.innerText = '';
        return;
    }

    if(score < 3) {
        bar.style.width = "30%";
        bar.style.backgroundColor = "#e74c3c";
        text.innerText = "Faible";
        text.style.color = "#e74c3c";
    } 
    else if (score < 5) {
        bar.style.width = "65%";
        bar.style.backgroundColor = "#f1c40f";
        text.innerText = "Moyen";
        text.style.color = "#f1c40f";
    } 
    else {
        bar.style.width = "100%";
        bar.style.backgroundColor = "#2ecc71";
        text.innerText = "Fort";
        text.style.color = "#2ecc71";
    }
}