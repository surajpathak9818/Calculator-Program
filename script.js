document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '';
    let operator = null;
    let previousInput = '';
    let equalsPressed = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.textContent;

            // Handle 'C' button to clear the display and reset state
            if (button.classList.contains('clear')) {
                currentInput = '';
                operator = null;
                previousInput = '';
                equalsPressed = false;
                display.textContent = '0';
                return;
            }

            // Handle '=' button to perform calculation
            if (button.classList.contains('equals')) {
                if (previousInput !== '' && currentInput !== '' && operator !== null) {
                    try {
                        // Using new Function() to safely evaluate the expression string
                        const result = new Function(`return ${previousInput} ${operator} ${currentInput}`)();
                        display.textContent = parseFloat(result.toFixed(8)).toString(); // Fix to 8 decimal places to avoid floating point issues
                        currentInput = display.textContent;
                        previousInput = '';
                        operator = null;
                        equalsPressed = true;
                    } catch (e) {
                        display.textContent = 'Error';
                        currentInput = '';
                        previousInput = '';
                        operator = null;
                    }
                }
                return;
            }

            // Handle number and decimal point input
            if (button.classList.contains('number') || button.classList.contains('decimal')) {
                // Reset on new number after equals has been pressed
                if (equalsPressed) {
                    currentInput = '';
                    equalsPressed = false;
                }

                // Prevent multiple decimal points
                if (value === '.' && currentInput.includes('.')) {
                    return;
                }

                // Prevent leading zero unless it's a decimal
                if (currentInput === '0' && value !== '.') {
                    currentInput = value;
                } else {
                    currentInput += value;
                }

                display.textContent = currentInput;
                return;
            }

            // Handle operator buttons
            if (button.classList.contains('operator')) {
                if (currentInput === '' && previousInput === '') {
                    // User pressed an operator first, start with 0
                    previousInput = '0';
                    operator = value;
                } else if (currentInput !== '' && previousInput === '') {
                    // First operand is ready, store it and the operator
                    previousInput = currentInput;
                    operator = value;
                    currentInput = '';
                } else if (currentInput === '' && previousInput !== '') {
                    // Change operator if already selected
                    operator = value;
                } else {
                    // Chain operations: calculate result and use it as the next previousInput
                    try {
                        const result = new Function(`return ${previousInput} ${operator} ${currentInput}`)();
                        previousInput = parseFloat(result.toFixed(8)).toString();
                        operator = value;
                        currentInput = '';
                        display.textContent = previousInput;
                    } catch (e) {
                        display.textContent = 'Error';
                        currentInput = '';
                        previousInput = '';
                        operator = null;
                    }
                }
            }
        });
    });
});
