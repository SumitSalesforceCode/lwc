import { LightningElement } from 'lwc';

export default class HtmlEvents extends LightningElement {
    handleEmailChange(event){
        this.Email = event.target.value;
        console.log('email is:' + this.email);
    }
    handleFirstNameChange(event){
        this.firstName = event.target.value;
        this.firstname = event.target.label;
        console.log('first name is:' + this.firstName);
        console.log('first name label is:' + this.firstname);
    }
    handleLastNameChange(event){
        this.lastName = event.target.value;
        console.log('last name is:' + this.lastName);
    }
    handleSalaryChange(event){
        this.salary = event.target.value;
        console.log('salary is:' + this.salary);
    }
    handlePhoneChange(event){
        this.phone = event.target.value;
        console.log('phone is:' + this.phone);
    }
    handleAgeChange(event){
        this.age = event.target.value;
        console.log('age is:' + this.age);
    }
    handleClick(event){
        this.event = event.target.label;
        console.log('button label is:' + this.event);
    }
}