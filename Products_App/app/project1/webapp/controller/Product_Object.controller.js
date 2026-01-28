sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("project1.controller.Product_Object", {

    onInit: function () {
      this.getOwnerComponent()
        .getRouter()
        .getRoute("RouteProductObject")
        .attachPatternMatched(this._onMatched, this);
    },
    _onMatched: function (oEvent) {
      const sProductId = oEvent.getParameter("arguments").productId;
      this.getView().bindElement({
        path: "/Products('" + sProductId + "')"
      });
    },
  });
});