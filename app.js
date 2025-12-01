function press(v) {
    document.getElementById("display").value += v;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let d = document.getElementById("display");
    try {
        d.value = eval(d.value);
    } catch {
        d.value = "Error";
    }
}