global class LeadSLAScheduler
implements Schedulable {

    global void execute(
        SchedulableContext sc
    ){

        Database.executeBatch(
            new LeadSLABreachBatch(),
            200
        );

    }

}