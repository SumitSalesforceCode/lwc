import { LightningElement } from 'lwc';

export default class AdvanceCalculator extends LightningElement {
    expression = '';
    result = '0';
    buttons = [
        { label: '7' }, { label: '8' }, { label: '9' }, { label: '/' },
        { label: '4' }, { label: '5' }, { label: '6' }, { label: '*' },
        { label: '1' }, { label: '2' }, { label: '3' }, { label: '-' },
        { label: '0' }, { label: '.' }, { label: '=' }, { label: '+' },
    ];

    handleInputChange(event) {
        this.expression = this.target.value;
        this.
    }
    handleButtonsClick() {

    }
    handleClear() {

    }
    handleBackSpace() {

    }
}