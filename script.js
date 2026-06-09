const display = document.getElementById('display');

// Adds numbers or operators to the screen
function appendValue(input) {
    display.value += input;
}

// Clears the entire screen
function clearDisplay() {
    display.value = '';
}

// Computes the result
function calculate() {
    try {
        // Function() is a safer alternative to eval() for evaluating math strings
        display.value = Function('"use strict";return (' + display.value + ')')();
    } catch (error) {
        display.value = 'Error';
    }
}