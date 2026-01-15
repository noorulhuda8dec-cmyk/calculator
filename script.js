function calculate() {
    let choice = document.getElementById("choice").value;
    let result = document.getElementById("result");

    if (choice == 5) {
        result.innerHTML = "Calculator Closed. Thank you!";
        return;
    }

    let num1 = parseFloat(prompt("Enter first number:"));
    let num2 = parseFloat(prompt("Enter second number:"));

    if (isNaN(num1) || isNaN(num2)) {
        result.innerHTML = "Invalid numbers!";
        return;
    }

    let answer;

    switch (choice) {
        case "1":
            answer = num1 + num2;
            break;
        case "2":
            answer = num1 - num2;
            break;
        case "3":
            answer = num1 * num2;
            break;
        case "4":
            answer = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
            break;
        default:
            result.innerHTML = "Invalid choice!";
            return;
    }

    result.innerHTML = "Result: " + answer;
}

function clearAll() {
    document.getElementById("choice").value = "";
    document.getElementById("result").innerHTML = "";
}