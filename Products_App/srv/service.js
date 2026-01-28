const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
   this.before("CREATE", "Products", (req) => {
  if (req.data.supplier) {
    req.data.supplier_ID = req.data.supplier.ID;
  }
});
});