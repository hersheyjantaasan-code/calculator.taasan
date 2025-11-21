function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteChar() {
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display").value;

    let operator = "";
    if (display.includes("+")) operator = "+";
    else if (display.includes("-")) operator = "-";
    else if (display.includes("*")) operator = "*";
    else if (display.includes("/")) operator = "/";
    else if (display.includes("%")) operator = "%";
    else {
        alert("No operator found!");
        return;
    }

    let parts = display.split(operator);
    let num1 = parseFloat(parts[0]);
    let num2 = parseFloat(parts[1]);
    let result = 0;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                result = "Error";
            } else {
                result = num1 / num2;
            }
            break;

        case "%":
            result = num1 % num2;
            break;

        default:
            result = "Invalid";
    }

    document.getElementById("display").value = result;
}
