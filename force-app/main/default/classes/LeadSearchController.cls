public with sharing class LeadSearchController {

    @AuraEnabled(cacheable=true)
    public static List<Lead> searchLeads(
        String searchKey,
        String rating,
        String state,
        String slaStatus
    ) {

        String query =
            'SELECT Id, Name, Company, Lead_Score__c,' +
            ' Lead_Rating__c, State__c, SLA_Status__c ' +
            'FROM Lead WHERE Id != null';

        if(String.isNotBlank(searchKey)){
            query += ' AND Name LIKE \'%' + searchKey + '%\'';
        }

        if(String.isNotBlank(rating)){
            query += ' AND Lead_Rating__c = \'' + rating + '\'';
        }

        if(String.isNotBlank(state)){
            query += ' AND State__c = \'' + state + '\'';
        }

        if(String.isNotBlank(slaStatus)){
            query += ' AND SLA_Status__c = \'' + slaStatus + '\'';
        }

        return Database.query(query);
    }
}