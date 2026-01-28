sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, MessageToast, MessageBox, Fragment) {
    "use strict";

    return Controller.extend("project1.controller.Product_Home", {
        onInit: function () {
            const oViewState = new sap.ui.model.json.JSONModel({
                showProducts: true,
                showSuppliers: false
            });

            this.getView().setModel(oViewState, "viewState");
        },
        onShowProducts: function () {
            const oVM = this.getView().getModel("viewState");
            oVM.setProperty("/showProducts", true);
            oVM.setProperty("/showSuppliers", false);
        },

        onShowSuppliers: function () {
            const oVM = this.getView().getModel("viewState");
            oVM.setProperty("/showProducts", false);
            oVM.setProperty("/showSuppliers", true);
        },

        onSearch: function (oEvent) {
            const sQuery = oEvent.getSource().getValue();
            const oTable = this.byId("productTable");
            const oBinding = oTable.getBinding("items");
            const oTable2 = this.byId("supplierTable");
            const oBinding2 = oTable2.getBinding("items");

            if (sQuery) {
                const oFilter = new sap.ui.model.Filter("name",
                    sap.ui.model.FilterOperator.Contains,
                    sQuery);

                oBinding.filter([oFilter]);
                oBinding2.filter([oFilter]);
            } else {

                oBinding.filter([]);
                oBinding2.filter([]);
            }
        },

        onSort: function () {
            const oTable = this.byId("productTable");
            const oBinding = oTable.getBinding("items");
            this._bDescending = !this._bDescending;
            oBinding.sort(
                new sap.ui.model.Sorter("price", this._bDescending)
            );
        },

        onAvatarPress: function (oEvent) {
            const oView = this.getView();

            if (!this._oProfilePopover) {
                Fragment.load({
                    id: oView.getId(),
                    name: "project1.view.fragment.ProfilePopover",
                    controller: this
                }).then((oPopover) => {
                    this._oProfilePopover = oPopover;
                    oView.addDependent(oPopover);
                    oPopover.openBy(oEvent.getSource());
                });
            } else {
                this._oProfilePopover.openBy(oEvent.getSource());
            }
        },

        onLogoutPress: function () {
            this._oProfilePopover?.close();
            MessageToast.show("😭");
        },

        onCreateSupplier: function () {
            const oView = this.getView();

            if (!this._oSupplierDialog) {
                this._oSupplierDialog = sap.ui.xmlfragment(
                    oView.getId(),
                    "project1.view.fragment.CreateSupplier",
                    this
                );
                oView.addDependent(this._oSupplierDialog);
            }

            oView.setModel(new JSONModel({
                name: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                country: "",
                supplierCode: "",
                rating: null,
                active: "true"
            }), "formData");

            this.byId("saveSupplierBtn").setEnabled(true);
            this._oSupplierDialog.open();
        },

        onSaveSupplier: function () {
            const oView = this.getView();
            const oSaveBtn = this.byId("saveSupplierBtn");

            if (!oSaveBtn.getEnabled()) return;

            oSaveBtn.setEnabled(false);
            oView.setBusy(true);

            const oPayload = oView.getModel("formData").getData();
            oPayload.active = oPayload.active === "true";

            oView.getModel()
                .bindList("/Suppliers")
                .create(oPayload)
                .created()
                .then(() => {
                    MessageToast.show("Supplier created successfully!");
                    this._oSupplierDialog.close();
                })
                .catch(() => {
                    MessageToast.show("Error while creating supplier");
                    oSaveBtn.setEnabled(true);
                })
                .finally(() => oView.setBusy(false));
        },

        onCancelSupplier: function () {
            this._oSupplierDialog.close();
        },

        onCreateProduct: function () {
            const oView = this.getView();

            if (!this._oProductDialog) {
                this._oProductDialog = sap.ui.xmlfragment(
                    oView.getId(),
                    "project1.view.fragment.CreateProduct",
                    this
                );
                oView.addDependent(this._oProductDialog);
            }

            oView.setModel(new JSONModel({
                name: "",
                description: "",
                price: null,
                currency: "INR",
                discount: null,
                taxRate: null,
                stock: null,
                minStock: null,
                status: "Active",
                category: "",
                brand: "",
                sku: "",
                imageUrl: "",
                releaseDate: null,
                supplierName: "",
                supplier_ID: null
            }), "productForm");

            this.byId("saveProductBtn").setEnabled(true);
            this._oProductDialog.open();
        },

        onSupplierSelected: function (oEvent) {
            const oItem = oEvent.getParameter("selectedItem");
            const oModel = this.getView().getModel("productForm");

            oModel.setProperty("/supplierName", oItem.getText());
            oModel.setProperty("/supplier_ID", oItem.getKey());
        },

        onSaveProduct: function () {
            const oView = this.getView();
            const oSaveBtn = this.byId("saveProductBtn");

            if (!oSaveBtn.getEnabled()) return;

            oSaveBtn.setEnabled(false);
            oView.setBusy(true);

            const oPayload = oView.getModel("productForm").getData();
            delete oPayload.supplierName;

            oView.getModel()
                .bindList("/Products")
                .create(oPayload)
                .created()
                .then(() => {
                    MessageToast.show("Product created successfully!");
                    this._oProductDialog.close();
                })
                .catch(() => {
                    MessageToast.show("Error creating product");
                    oSaveBtn.setEnabled(true);
                })
                .finally(() => oView.setBusy(false));
        },

        onCancelProduct: function () {
            this._oProductDialog.close();
        },

        onDeleteProduct: function (oEvent) {
            const oCtx = oEvent.getSource().getParent().getBindingContext();
            if (!oCtx) return;

            MessageBox.confirm("Delete this product?", {
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.OK) {
                        oCtx.delete()
                            .then(() => MessageToast.show("Product deleted"))
                            .catch(() => MessageBox.error("Delete failed"));
                    }
                }
            });
        },
        onDeleteSupplier: function (oEvent) {
            const oCtx = oEvent.getSource().getParent().getBindingContext();
            if (!oCtx) return;

            MessageBox.confirm("Delete this Supplier?", {
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.OK) {
                        oCtx.delete()
                            .then(() => MessageToast.show("Supplier deleted"))
                            .catch(() => MessageBox.error("Supplier failed"));
                    }
                }
            });
        },
        onPress: function (oEvent) {
            const sProductId = oEvent.getSource()
                .getBindingContext()
                .getProperty("ID");

            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteProductObject", { productId: sProductId });
        },
        onSupplierPress: function (oEvent) {
            const sSupplierId = oEvent.getSource()
                .getBindingContext()
                .getProperty("ID");

            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteSupplierObject", {
                    supplierId: sSupplierId
                });
        }

    });
});
