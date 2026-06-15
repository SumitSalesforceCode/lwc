import { LightningElement, wire } from 'lwc';
import getLeadKPIs from '@salesforce/apex/LeadKPIController.getLeadKPIs';
export default class LeadKpiCards extends LightningElement{
    totalLeads = 0;
    hotLeads = 0;
    warmLeads = 0;
    coldLeads = 0;
    breachedLeads = 0;

    @wire(getLeadKPIs)
    wiredKPIs({ data, error }) {

        if(data){

            this.totalLeads = data.totalLeads;
            this.hotLeads = data.hotLeads;
            this.warmLeads = data.warmLeads;
            this.coldLeads = data.coldLeads;
            this.breachedLeads = data.breachedLeads;

        } else if(error){
            console.error(error);
        }
    }
}
