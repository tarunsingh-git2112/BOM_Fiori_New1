sap.ui.define(["sap/ui/core/format/DateFormat"], function (DateFormat) {
	"use strict";
	var formatter = {

        typeFontChange: function (oText) {
            if (oText !== "") {
                this.addStyleClass("ClassFontChange");
            } else {
                return oText;
            }
            return oText;
        },

        trimPernr: function (oPernr) {
            if (oPernr !== "") {
                var trimmedPernr = oPernr.substring(3, 8);
                return trimmedPernr;
            } else {
                return oPernr;
            }
        },
        
        appType: function (oAppTyp) {
            if (oAppTyp == "RES") {
                return "Resignation";
            } else if (oAppTyp == "VRS") {
                return "VRS";
            }
            else {
                oAppTyp;
            }
        }

    };
    return formatter;
}, true);