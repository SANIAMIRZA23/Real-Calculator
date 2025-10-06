var firstnum;
var secondnum;
var firstnumarray = [];
var secondnumarray = [];
var operator;
var result = 0;
var Display = document.getElementById("display");
var step = 0;

function getNumber(num) {
    if (step === 0 || step === 1) {
        firstnumarray.push(num);
        firstnum = Number(firstnumarray.join(""));
        step = 1;
        Display.value = firstnum;
    } else if (step === 2) {
        secondnumarray.push(num);
        secondnum = Number(secondnumarray.join(""));
        Display.value = secondnum;
    }
}

function getOperator(op) {
    step = 2;
    secondnumarray = [];
    operator = op;
}

function calculateEquals() {
    if (secondnumarray.length === 0) {
        secondnum = Number(Display.value) || 0;
    }

    switch (operator) {
        case "+":
            result = firstnum + secondnum;
            break;
        case "-":
            result = firstnum - secondnum;
            break;
        case "*":
            result = firstnum * secondnum;
            break;
        case "/":
            result = secondnum !== 0 ? firstnum / secondnum : "Error";
            break;
        case "%":
            result = firstnum % secondnum;
            break;
        default:
            result = firstnum;
    }

    Display.value = result;
    secondnumarray = [];
    firstnum = result;
    step = 1;
}

function clearDisplay() {
    firstnum = null;
    secondnum = null;
    firstnumarray = [];
    secondnumarray = [];
    operator = null;
    step = 0;
    Display.value = 0;
}

function deleteLast() {
    if (step === 1 && firstnumarray.length > 0) {
        firstnumarray.pop();
        firstnum = Number(firstnumarray.join("")) || 0;
        Display.value = firstnum;
    } else if (step === 2 && secondnumarray.length > 0) {
        secondnumarray.pop();
        secondnum = Number(secondnumarray.join("")) || 0;
        Display.value = secondnum;
    }
}
