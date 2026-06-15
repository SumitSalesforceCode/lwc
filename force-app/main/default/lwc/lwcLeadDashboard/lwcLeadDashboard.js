import { LightningElement, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getLeads from '@salesforce/apex/leadDashboard.getLeads';

const COLUMNS = [
    { label: 'Lead Name', fieldName: 'Name' },
    { label: 'Company', fieldName: 'Company' },
    { label: 'Score', fieldName: 'Lead_Score__c', type: 'number' },
    { label: 'Rating', fieldName: 'Lead_Rating__c' },
    { label: 'SLA Status', fieldName: 'SLA_Status__c' },
    { label: 'Owner', fieldName: 'ownerName' }
];
export default class LwcLeadDashboard extends LightningElement {
 leads = [];
    columns = COLUMNS;
    wiredLeadResult;

    @wire(getLeads)
    wiredLeads(result) {
        this.wiredLeadResult = result;

        if (result.data) {
            this.leads = result.data.map(row => {
                return {
                    ...row,
                    ownerName: row.Owner?.Name
                };
            });
        }
    }

    handleRefresh() {
        refreshApex(this.wiredLeadResult);
    }
}