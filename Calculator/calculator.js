let calculation = localStorage.getItem('calculation') || '';
updateDisplay();
function updateDisplay() {
    document.getElementById('display').value = calculation;
}
function number(no){
    calculation += no;
    localStorage.setItem('calculation', calculation);
    updateDisplay();
}
function Equalto(){
    try {
        let result = eval(calculation);
        calculation = result.toString();
    } catch {
        calculation = 'Error';
    }
    localStorage.setItem('calculation', calculation);
    updateDisplay();
}
function Clear() {
    calculation = '';
    localStorage.setItem('calculation', calculation);
    updateDisplay();
}

function DeleteOne() {
    calculation = calculation.slice(0, -1);
    localStorage.setItem('calculation', calculation);
    updateDisplay();
}