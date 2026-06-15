public with sharing class LeadKPIController {

    @AuraEnabled(cacheable=true)
    public static Map<String,Integer> getLeadKPIs(){

        Map<String,Integer> result =
            new Map<String,Integer>();

        result.put(
            'totalLeads',
            [SELECT Count() FROM Lead]
        );

        result.put(
            'hotLeads',
            [SELECT Count()
             FROM Lead
             WHERE Rating='Hot']
        );

        result.put(
            'warmLeads',
            [SELECT Count()
             FROM Lead
             WHERE Rating='Warm']
        );

        result.put(
            'coldLeads',
            [SELECT Count()
             FROM Lead
             WHERE Rating ='Cold']
        );

        result.put(
            'breachedLeads',
            [SELECT Count()
             FROM Lead
             WHERE SLA_Status__c='Breached']
        );

        return result;
    }
}