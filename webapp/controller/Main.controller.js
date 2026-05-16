sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("project3.controller.Main", {
        
        onInit: function () {
            var oModel = this.getOwnerComponent() ? this.getOwnerComponent().getModel() : null;
            if (!oModel) {
                var oData = {
                    fullName: "",
                    email: "",
                    phone: "",
                    bio: "",
                    terms: false,
                    notifications: false
                };
                oModel = new JSONModel(oData);
                this.getView().setModel(oModel);
            }
        },

        onValidate: function () {
            var oView = this.getView();
            var bValidationError = false;

            // 1. Validate Input Fields
            var aInputIds = ["idName", "idEmail", "idPhone"];
            aInputIds.forEach(function (sId) {
                var oInput = oView.byId(sId);
                var sValue = oInput.getValue();
                if (!sValue || sValue.trim() === "") {
                    oInput.setValueState("Error");
                    oInput.setValueStateText("This field is required");
                    bValidationError = true;
                } else {
                    oInput.setValueState("None");
                }
            });

            // 2. Validate Terms & Conditions Checkbox
            var oCheckBox = oView.byId("idCheck");
            if (!oCheckBox.getSelected()) {
                oCheckBox.addStyleClass("errorBorder"); // Custom CSS class for red border
                bValidationError = true;
            } else {
                oCheckBox.removeStyleClass("errorBorder");
            }

            if (bValidationError) {
                MessageToast.show("Please fill all required fields and accept Terms.");
                oView.byId("idSaveBtn").setVisible(false);
            } else {
                MessageToast.show("Validation Successful! You can now save.");
                oView.byId("idSaveBtn").setVisible(true);
            }
        },

        onSave: function () {
            MessageToast.show("Data Saved Successfully!");
            this.getView().byId("idSaveBtn").setVisible(false);
        },

        onCancel: function () {
            var oEmptyData = {
                fullName: "",
                email: "",
                phone: "",
                bio: "",
                terms: false,
                notifications: false
            };
            this.getView().getModel().setData(oEmptyData);

            // Clear Input Value States
            var aInputIds = ["idName", "idEmail", "idPhone"];
            aInputIds.forEach(function (sId) {
                this.getView().byId(sId).setValueState("None");
            }.bind(this));

            // Clear Checkbox Error Style
            var oCheckBox = this.getView().byId("idCheck");
            oCheckBox.removeStyleClass("errorBorder");

            this.getView().byId("idSaveBtn").setVisible(false);
            MessageToast.show("Form Cleared.");
        }
    });
});