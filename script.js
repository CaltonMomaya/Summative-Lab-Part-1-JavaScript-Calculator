

// Array to store calculation history
let calculationHistory = [];

// Function to add a calculation to history
function addToHistory(operand1, operand2, operator, result) {
    const calculation = {
        operand1: operand1,
        operand2: operand2,
        operator: operator,
        result: result
    };
    calculationHistory.push(calculation);
}

// Basic operation functions
function add(a, b) {
    const result = a + b;
    addToHistory(a, b, '+', result);
    return result;
}

function subtract(a, b) {
    const result = a - b;
    addToHistory(a, b, '-', result);
    return result;
}

function multiply(a, b) {
    const result = a * b;
    addToHistory(a, b, '*', result);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        console.error("Error: Division by zero is not allowed.");
        return null;
    }
    const result = a / b;
    addToHistory(a, b, '/', result);
    return result;
}

// Function to display history
function displayHistory() {
    if (calculationHistory.length === 0) {
        console.log("No calculations have been performed yet.");
    } else {
        console.log("Calculation History:");
        calculationHistory.forEach((calc, index) => {
            console.log(
                `${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`
            );
        });
    }
}

// ======================
// Testing  Calculator
// ======================

console.log("Addition: ", add(5, 3));      // 8
console.log("Subtraction: ", subtract(10, 4)); // 6
console.log("Multiplication: ", multiply(6, 7)); // 42
console.log("Division: ", divide(20, 5));      // 4

// Display the history
displayHistory();

// Trying division by zero
divide(10, 0);

// Display updated history
displayHistory();
