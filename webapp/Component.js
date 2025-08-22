sap.ui.define([
    "sap/ui/core/UIComponent",
    "sapips/training/jsonbinding/model/models",
    "sap/ui/model/resource/ResourceModel"
], (UIComponent, models, ResourceModel) => {
    "use strict";

    return UIComponent.extend("sapips.training.jsonbinding.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            var i18nModel = new ResourceModel({
                bundleName: "sapips.training.jsonbinding.i18n.i18n"
            });

            this.setModel(i18nModel, "i18n");
            sap.ui.getCore().setModel(i18nModel, "i18n");
        }
    });
});