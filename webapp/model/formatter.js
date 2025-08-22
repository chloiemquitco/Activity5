sap.ui.define([
    "sap/m/library"
], (mobileLibrary) => {
    "use strict";

    return {
        setProductDetails: function (oSelectedItem) {
            if (!oSelectedItem) {
                return {};
            }

            var oContext = oSelectedItem.getBindingContext("ProductsModel");
            if (!oContext) {
                return {};
            }

            var oData = oContext.getObject();

            return {
                ProductId: oData.ProductID || "",
                ProductName: oData.ProductName || "",
                QuantityPerUnit: oData.QuantityPerUnit || "",
                UnitPrice: oData.UnitPrice || 0,
                UnitsInStock: oData.UnitsInStock || 0,
                Discontinued: oData.Discontinued || false
            };
        },

        formatMail: function (sEID) {
            if (!sEID) {
                return "";
            }

            var oBundle = sap.ui.getCore().getModel("i18n").getResourceBundle();

            return mobileLibrary.URLHelper.normalizeEmail(
                sEID + oBundle.getText("domain"),
                oBundle.getText("mailSubject", [sEID]),
                oBundle.getText("mailBody")
            );
        },

        formatStockValue: function(fUnitPrice, iStockLevel, sCurrCode) {
            var oBundle = sap.ui.getCore().getModel("i18n").getResourceBundle();
            var sText = oBundle.getText("currentStockValue");

            if (!fUnitPrice || !iStockLevel) {
                return sText + ": " + "No Stock Value";
            }
            return sText + ": " + (fUnitPrice * iStockLevel);
        }
    };
});
