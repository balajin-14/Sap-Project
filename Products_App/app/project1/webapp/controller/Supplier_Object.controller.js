sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("project1.controller.Supplier_Object", {

        onInit: function () {
            this.getOwnerComponent()
                .getRouter()
                .getRoute("RouteSupplierObject")
                .attachPatternMatched(this._onMatched, this);
        },

        _onMatched: function (oEvent) {
            const sSupplierId = oEvent.getParameter("arguments").supplierId;

            this.getView().bindElement({
                path: "/Suppliers('" + sSupplierId + "')"
            });
        }
    });
});
