// CALCULATOR PROGRAM

const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

// 1. Backspace feature
function backspace(){
    display.value = display.value.slice(0, -1);
}

// 2. Safe calculation replacement for eval()
function safeEval(str) {
    const sanitized = str.replace(/[^0-9+\-*/.]/g, '');
    
    try {
        return new Function(`return ${sanitized}`)();
    } catch {
        return "Error";
    }
}

function calculate(){
    if (!display.value) return;
    
    const result = safeEval(display.value);
    
    if (result === undefined || isNaN(result) || result === Infinity) {
        display.value = "Error";
    } else {
        display.value = result;
    }
}