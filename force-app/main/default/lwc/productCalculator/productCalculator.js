import { LightningElement } from 'lwc';

export default class ProductCalculator extends LightningElement {
    // here i am testing lwctesting
    price = 100;
    quantity = 2;
    taxRate = 18;

    get price() {
        return this.price;
    }
    get quantity() {
        return this.quantity;
    }
    set quantity(value) {
        if (parseInt(value) >= 1) {
            this.quantity = this.parseInt(value);
        } else {
            this.quantity = 1;
        }
    }
    get subTotal(){
        return this.quantity * this.price;
    }
    get taxRate(){
        return this.subTotal * this.taxRate;
    }
    get total(){
        return this.subTotal + this.taxRate;
    }
    get fromatTotal(){
        return `${this.total.toFixed(2)}`
    }
    handleClick(){
        this.quantity =  this.quantity +1;
    }
}
