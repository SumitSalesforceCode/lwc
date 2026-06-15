@isTest
private class leadSLABreachBatchTest {

    @isTest
    static void testBatch(){

        Lead ld = new Lead(
            LastName='Test Lead',
            Company='ABC',
            Contacted__c=false,
            SLA_Status__c='Pending',
            Lead_Assigned_Date__c=
                System.now().addDays(-2)
        );

        insert ld;

        Test.startTest();

        Database.executeBatch(
            new LeadSLABreachBatch(),
            200
        );

        Test.stopTest();

        ld = [
            SELECT SLA_Status__c
            FROM Lead
            WHERE Id=:ld.Id
        ];

        System.assertEquals(
            'Breached',
            ld.SLA_Status__c
        );
    }
}