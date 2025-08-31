// Select all the elements we need from the HTML
const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-display');
const operatorKeys = keys.querySelectorAll('[data-action="add"], [data-action="subtract"], [data-action="multiply"], [data-action="divide"]');

// Initialize variables to store calculator state
let displayValue = '0';
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

// Function to update the display
function updateDisplay() {
    display.textContent = displayValue;
}

// Function to handle number and decimal clicks
function inputDigit(digit) {
    if (waitingForSecondValue === true) {
        displayValue = digit;
        waitingForSecondValue = false;
    } else {
        displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
    updateDisplay();
}

// Function to handle decimal point
function inputDecimal(dot) {
    if (waitingForSecondValue === true) {
        displayValue = '0.';
        waitingForSecondValue = false;
        return;
    }

    if (!displayValue.includes(dot)) {
        displayValue += dot;
    }
    updateDisplay();
}

// Function to handle operators
function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondValue) {
        operator = nextOperator;
        return;
    }

    if (firstValue === null) {
        firstValue = inputValue;
    } else if (operator) {
        const result = performCalculation[operator](firstValue, inputValue);
        displayValue = `${parseFloat(result.toFixed(7))}`;
        firstValue = result;
    }

    waitingForSecondValue = true;
    operator = nextOperator;
    updateDisplay();
}

// Object to store calculation functions
const performCalculation = {
    'divide': (firstNum, secondNum) => firstNum / secondNum,
    'multiply': (firstNum, secondNum) => firstNum * secondNum,
    'add': (firstNum, secondNum) => firstNum + secondNum,
    'subtract': (firstNum, secondNum) => firstNum - secondNum
};

// Function to reset the calculator
function resetCalculator() {
    displayValue = '0';
    firstValue = null;
    operator = null;
    waitingForSecondValue = false;
    // Also remove the active highlight on clear
    operatorKeys.forEach(key => key.classList.remove('is-depressed'));
    updateDisplay();
}

// Add an event listener to the calculator keys
keys.addEventListener('click', (event) => {
    const { target } = event;

    if (!target.matches('button')) {
        return;
    }

    // Remove highlight from all operator keys first
    operatorKeys.forEach(key => key.classList.remove('is-depressed'));

    if (target.classList.contains('key-operator')) {
        handleOperator(target.dataset.action);
        target.classList.add('is-depressed'); // Add highlight to the clicked operator
        return;
    }

    if (target.dataset.action === 'decimal') {
        inputDecimal(target.textContent);
        return;
    }

    if (target.dataset.action === 'clear') {
        resetCalculator();
        return;
    }

    if (target.dataset.action === 'calculate') {
        handleOperator(operator);
        updateDisplay();
        return;
    }

    inputDigit(target.textContent);
});

// Initial display setup
updateDisplay();