import { LightningElement } from 'lwc';

export default class NestedIfElse extends LightningElement {
    person = {
        name : 'John Doe',
        age : 30,
        city : 'New York',
        email : 'john@gmail.com',
        title : 'Software Engineer'
    }
    user;
    gradeA = false;
    gradeB = false;
    gradeC = false;
    gradeD = false;
    
    handleMarksChange(event){
        let marks = event.target.value;
        if(marks >= 90){
            this.gradeA = true;
            this.gradeB = false;
            this.gradeC = false;
            this.gradeD = false;
        } else if(marks >= 80){
            this.gradeA = false;
            this.gradeB = true;
            this.gradeC = false;
            this.gradeD = false;
        } else  if(marks >= 70){
            this.gradeA = false;
            this.gradeB = false;
            this.gradeC = true;
            this.gradeD = false;
        } else {
            this.gradeA = false;
            this.gradeB = false;
            this.gradeC = false;
            this.gradeD = true;
        }
    }

}