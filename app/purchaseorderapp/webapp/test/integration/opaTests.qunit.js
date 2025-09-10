sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'com/po/purchaseorderapp/test/integration/FirstJourney',
		'com/po/purchaseorderapp/test/integration/pages/PurchaseOrderSetList',
		'com/po/purchaseorderapp/test/integration/pages/PurchaseOrderSetObjectPage',
		'com/po/purchaseorderapp/test/integration/pages/POItemsSetObjectPage'
    ],
    function(JourneyRunner, opaJourney, PurchaseOrderSetList, PurchaseOrderSetObjectPage, POItemsSetObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('com/po/purchaseorderapp') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onThePurchaseOrderSetList: PurchaseOrderSetList,
					onThePurchaseOrderSetObjectPage: PurchaseOrderSetObjectPage,
					onThePOItemsSetObjectPage: POItemsSetObjectPage
                }
            },
            opaJourney.run
        );
    }
);