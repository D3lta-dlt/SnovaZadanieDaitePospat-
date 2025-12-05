// Задача 1
const containsChar = (word, letter) => {
    if (word.includes(letter)) {
        return true;
    } else {
        return false;
    }
}


// Задача 2
const reverse = (str) => {
    return str.split("").reverse().join('');
}

// Задача 3
const wordsToRegister = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str[i].toLowerCase();
        } else {
            result += str[i].toUpperCase();
        }
    }
    return result;
}

// Задача 4
const sumOfDigitsInString = (str) => {
let sum = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (char >= '0' && char <= '9') {
            sum += parseInt(char, 10);
        }
    }
    return sum;
};

// Задача 5
const checkChars = (str, orig, repl) => {
    if (str.includes(orig)) {
        return str.replace(orig, repl);
    } else {
        return ('Error')
    }
}
// :)