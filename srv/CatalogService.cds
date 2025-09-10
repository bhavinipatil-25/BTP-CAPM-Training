using { anubhav.db } from '../db/datamodel';
using { cappo.cds } from '../db/CDSViews';

service CatalogService @(path: 'CatalogService') {
    entity BusinessPartnerSet as projection on db.master.businesspartner;
    entity EmployeeSet as projection on db.master.employees;
    entity ProductSet as projection on db.master.product;
    entity POItemsSet as projection on db.transaction.poitems;
    entity PurchaseOrderSet @(
        odata.draft.enabled : true,
        Common.DefaultValuesFunction : 'getOrderDefaults'
        )
    as projection on db.transaction.purchaseorder
    actions{
         @cds.odata.bindingparameter.name : '_bhavini'
         @Common.SideEffects : {
            TargetProperties : [
                '_bhavini/GROSS_AMOUNT',
            ],
         }

        action boost() returns PurchaseOrderSet;  
        action setOrderProcessing();
         function largestOrder() returns array of PurchaseOrderSet;
         function getOrderDefaults () returns array of PurchaseOrderSet;
        
    };

    

}

