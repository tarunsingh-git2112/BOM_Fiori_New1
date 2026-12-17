sap.ui.define(["sap/ui/core/format/DateFormat"], function (DateFormat) {
	"use strict";
	var formatter = {

        setStatus: function (sStatus) {
            if (sStatus == "S") {
                return "Success";
            } else if (sStatus == "E") {
                return "Error";
            } else if (sStatus == "") {
                return "None";
            }
        },

        formatDate: function (oDate) {
            var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "dd.MM.yyyy"
            });
            if (oDate) {
                return oFormat.format(oDate);
            } else {
                return oDate;
            }
        },

        fnStatus: function (oValue) {
            if (oValue === "A") {
              return "Approved";
            } else if (oValue === "R") {
              return "Cancelled";
            } else if (oValue === "P") {
              return "Pending";
            } else {
              return "";
            }
        }

    };
    return formatter;
}, true);