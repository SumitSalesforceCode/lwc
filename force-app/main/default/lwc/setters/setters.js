import { LightningElement } from 'lwc';

export default class Setters extends LightningElement {
    count = 0;

    get count(){
        return this.count;
    }
     set count(value){
        if(typeof value == 'number'){
          this.count = value;
        }else{
            console.error(`count must be a number`);
        }
    }
    handleIncrement(){
        // this.count =  this.count + 1;
        this.count = this.count +1;
        // this.count = "ABC";

    }
}