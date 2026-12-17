sap.ui.define(["sap/ui/core/format/DateFormat"], function (DateFormat) {
  "use strict";
  var formatter = {

    dateFormat: function (oDate) {
      var formattedDate;
      if ((oDate === "0000-00-00") || (oDate === "    -  -  ") || (oDate === undefined)) {
        formattedDate = null;
      } else {
        var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
          pattern: "dd/MM/yyyy"
        });
        formattedDate = oFormat.format(oDate);
      }
      return formattedDate;
    },
    monthFormat: function (oMonthYr) {
      oMonthYr = oMonthYr.substr(0, 2) + "/" + oMonthYr.substr(2, 6);
      return oMonthYr;
    },

    status: function (oValue) {
      switch (oValue) {
        case 'P':
          return 'Pending';
        case 'A':
          return 'Approved';
        case 'R':
          return 'Rejected';
      }
    },
    zeroFormat: function (oValue) {
      if (Number(oValue).toString() !== "0") {
        return Number(oValue).toString();
      } else {
        return "";
      }
    }
  };
  return formatter;
}, true);