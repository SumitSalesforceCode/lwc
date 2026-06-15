global with sharing class LeadSLABreachBatchs {
     global Database.QueryLocator start(
        Database.BatchableContext bc
    ){

        return Database.getQueryLocator([
            SELECT Id,
                   SLA_Status__c,
                   Contacted__c,
                   Lead_Assigned_Date__c
            FROM Lead
            WHERE Contacted__c = false
            AND SLA_Status__c = 'Pending'
            AND Lead_Assigned_Date__c <= :System.now().addHours(-24)
        ]);
    }

    global void execute(
        Database.BatchableContext bc,
        List<Lead> scope
    ){

        for(Lead ld : scope){
            ld.SLA_Status__c = 'Breached';
        }

        update scope;
    }

    global void finish(
        Database.BatchableContext bc
    ){
    }
}