sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sapips/training/jsonbinding/model/formatter"
], (Controller, JSONModel, formatter) => {
    "use strict";

    return Controller.extend("sapips.training.jsonbinding.controller.MainView", {
        formatter: formatter,

        onInit: function () {
            this.getView().setModel(sap.ui.getCore().getModel("i18n"), "i18n");
            this.formatter = formatter;
            
            var oData = {
                EID: "chloie.m.quitco",
                Enabled: true,
                Address: {
                    Street: "123 Main St",
                    City: "Cebu",
                    Zip: "6000",
                    Country: "Philippines"
                },
                SalesAmount: "200",
                CurrencyCode: "PHP"
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);

            var oProductDetailsModel = new JSONModel({});
            this.getView().setModel(oProductDetailsModel, "ProductDetails");

            var oProductsModel = new JSONModel();
            var spath = "/model/ProductsModel.json"
            oProductsModel.loadData(spath);
            this.getView().setModel(oProductsModel, "ProductsModel");

        },

        onProductSelect: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem");

            var oContext = oSelectedItem.getBindingContext("ProductsModel");

            var oProductData = oContext.getObject();

            var sCurrencyCode = this.getView().getModel().getProperty("/CurrencyCode");

            var oProductDetails = Object.assign({}, oProductData, {
                CurrencyCode: sCurrencyCode
            });

            this.getView().getModel("ProductDetails").setData(oProductDetails);
        }

    });
});
