import { LightningElement } from 'lwc';

export default class Getter extends LightningElement {
    firstName = 'Sumit';
    lastName = 'Singh';
    // fullName = this.firstName + '  ' + this.lastName;
    marks;

    get fullName(){
        return `${this.firstName}  ${this.lastName}`;
    }
    get gradeA(){
        if(parseInt(this.marks) >= 90){
            return 'Grade A';
        }
        return false;
    }
    get gradeB(){
        if(parseInt(this.marks) >= 80 && parseInt(this.marks) < 90){
            return 'Grade B';
        }
        return false;
    }
    get gradeC(){
        if(parseInt(this.marks) < 80){
            return 'Grade C';
        }
        return false;
    }
    handleMarksChange(event){
        this.marks = event.target.value;
    }
}