sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/Device" // <-- add this
], function (Controller, Device) {
    "use strict";

    return Controller.extend("zmtrjobrotation.controller.View1", {
        onInit: function () {
            var url = window.location.href.split('#')[0];

            // Use the injected Device module, not the global
            if (Device.system.desktop || Device.system.tablet) {
                this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
                this.getView().getModel("oGlobalModel").setProperty("/visible", true);
            }

            // IMPORTANT: make sure the logical expression is grouped correctly
            if (
                (Device.system.desktop && url.includes("testbomhrms.bankofmaharashtra.bank.in")) ||
                (Device.system.desktop && url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))
            ) {
                this.getView().getModel("oGlobalModel").setProperty("/visible", false);
            }
        }
    });
});