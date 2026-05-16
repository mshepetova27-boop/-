const numberInput = document.getElementById('number');
const calculateButton = document.getElementById('calculate-button');
const errorMessage = document.getElementById('error-message');
const result = document.getElementById('result');

let userInteractionTimeout;
// проверка на подходящее число
function validateInput() {
    const number = parseInt(numberInput.value);
    if (isNaN(number) || number < 0 || number > 170) {
        errorMessage.textContent = 'Пожалуйста, введите число от 1-170';
        return false;
    }
    errorMessage.textContent = '';
    return true;
}
// функция факториала
function calculateFactorial(number) {
    let result = 1;
    for (let i = 2; i <= number; i++) {
        result *= i;
    }
    return result;
}
// картинка
function resetUserInteractionTimeout() {
    clearTimeout(userInteractionTimeout);
    userInteractionTimeout = setTimeout(() => {
        result.textContent = 'Мне кажется, что вы отвлеклись!';
        result.innerHTML = '<img src="Images/FPicture.jpg" alt="Funny Picture" id="FPicrure">';
    }, 60000);
}
// кнопка
calculateButton.addEventListener('click', () => {
    if (validateInput()) {
        const number = parseInt(numberInput.value);
        const factorial = calculateFactorial(number);
        result.textContent = `Факториал от ${number} это ${factorial}.`;
    }
    resetUserInteractionTimeout();
});

numberInput.addEventListener('input', validateInput);
numberInput.addEventListener('input', resetUserInteractionTimeout);
calculateButton.addEventListener('mouseover', resetUserInteractionTimeout);
calculateButton.addEventListener('keydown', resetUserInteractionTimeout);
// через Enter
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        calculateButton.click();
    }
});

resetUserInteractionTimeout();