sap.ui.define([
    "sap/ui/core/UIComponent",
    "project3/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("project3.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // 1. Call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // 2. Set the device model
            this.setModel(models.createDeviceModel(), "device");

            // 3. Initialize the application data model (Empty Form State)
            // This ensures the view has a model to bind to immediately on load
            const oData = {
                fullName: "",
                email: "",
                phone: "",
                bio: "",
                terms: false,
                notifications: false
            };
            const oModel = new JSONModel(oData);
            this.setModel(oModel); 

            // 4. Enable routing
            this.getRouter().initialize();
        }
    });
});