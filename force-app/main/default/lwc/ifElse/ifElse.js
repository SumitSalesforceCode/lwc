import { LightningElement } from 'lwc';

export default class IfElse extends LightningElement {
    isTom = false;
    isJerry = true;
    showTom = false;
    showJerry = true;

    handleTomClick(event){
        this.isTom = true;
        this.isJerry = false;


    }
    handleJerryClick() {
        this.isJerry = true;
        this.isTom = false;
    }
    handleTomChange(event){

    }
    handleJerryChange(event){
    }
}