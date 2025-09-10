module.exports = cds.service.impl( async function() {

    //
    const { EmployeeSet, PurchaseOrderSet, POItemsSet } = this.entities;
    // define generic handler
    this.before('update', EmployeeSet, (req,res) => {
        console.log(req.data.salaryAmount);
        if(parseFloat(req.data.salaryAmount) >= 1000000){
            req.error(500, "salary must be less that 1000000");
        }

    });
    this.on('getOrderDefaults', async req => {
        return {OVERALL_STATUS: 'N'};
      });
    this.on('setOrderProcessing', PurchaseOrderSet, async (req) => {
        const tx = cds.tx(req);
        await tx.update(PurchaseOrderSet, req.params[0].ID).set({OVERALL_STATUS: 'D'});
        
    })
  this.on('boost', async (req,res) => {
        try {
            const ID = req.params[0];
            console.log("Hey Amigo, Your purchase order with id " + JSON.stringify(req.params[0]) + " will be boosted");
            const tx = cds.tx(req);
            //CDS Query Language - communicate to DB in agnostic manner
            await tx.update(PurchaseOrderSet).with({
                GROSS_AMOUNT: { '+=' : 20000 },
                NOTE: 'Boosted!!'
            }).where(ID);
        } catch (error) {
            return "Error " + error.toString();
        }
    });
   this.on('largestOrder', async (req,res) => {
        try {
            //const ID = req.params[0];
            const tx = cds.tx(req);
            
            //SELECT * UPTO 1 ROW FROM dbtab ORDER BY GROSS_AMOUNT desc
            const reply = await tx.read(PurchaseOrderSet).orderBy({
                GROSS_AMOUNT: 'desc'
            }).limit(1);

            return reply;
        } catch (error) {
            return "Error " + error.toString();
        }
    });
})