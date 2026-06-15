public with sharing class leadDashboard {
    @AuraEnabled(cacheable=true)
    public static List<Lead> getLeads() {
        return [
            SELECT Id,
                   Name,
                   Company,
                   Lead_Score__c,
                   Rating,
                   SLA_Status__c,
                   Owner.Name
            FROM Lead
            ORDER BY CreatedDate DESC
        ];
    }
}