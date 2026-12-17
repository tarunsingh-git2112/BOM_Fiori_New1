sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("ztest.controller.View1", {
       
 onButtonPress: function () {
            MessageToast.show("Button clicked!");
            var oText = this.byId("txtHello");
            oText.setText("Hello UI5 Button Clicked!");
        }

    });
});