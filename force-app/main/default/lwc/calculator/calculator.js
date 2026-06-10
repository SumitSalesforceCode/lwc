import { LightningElement } from 'lwc';

export default class Calculator extends LightningElement {
    firstNumber = 0;
    secondNumber = 0;
    result = 0;

    handleFirstNumberChange(event) {
        this.firstNumber = parseFloat(event.target.value) || 0;
    }
    handleSecondNumberChange(event) {
        this.secondNumber = parseFloat(event.target.value) || 0;
    }
    handleAdd() {
        if (this.firstNumber && this.secondNumber) {
            this.result = this.firstNumber + this.secondNumber;
        } else {
            alert('Please enter valid numbers in both fields.');
        }
    }
    handleSubtract() {
        if (this.firstNumber && this.secondNumber) {
            this.result = this.firstNumber - this.secondNumber;
        } else {
            alert('Please enter valid numbers in both fields.');
        }
    }
    handleMultiply() {
        if (this.firstNumber && this.secondNumber) {
            this.result = this.firstNumber * this.secondNumber;
        } else {
            alert('Please enter valid numbers in both fields.');
        }
    }
    handleDivide() {
        if (this.firstNumber && this.secondNumber) {
            if (this.secondnumber == '0' || this.secondNumber === '0') {
                alert('Can\'t divide by zero');
                return;
            }
            this.result = (parseInt(this.firstNumber)) / (parseInt(this.secondNumber)).toFixed(2);;
        }else{
            alert('Please enter valid numbers in both fields.');
        }
    }

}