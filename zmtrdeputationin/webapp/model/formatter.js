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
        zoneslice:function(oVal){
            if(!!oVal){
                return oVal.split("(")[1].slice(0, -1);        

            }
        },
makeEmpty:function(oZero){
    if(parseInt(oZero)===0){
        return '';
    }else{
        return oZero;
    }

},
eCode:function(oCode){
    if(oCode==="Z"){
        return "Zone Code";
    }else if(oCode==="B"){
        return "Branch Code";

    }else{
        return "Department Code";

    }
},
eDescription:function(ovall){
    if(ovall==="Z"){
        return "Zone Description";
    }else if(ovall==="B"){
        return "Branch Description";

    }else{
        return "Department Description";

    }
},
        formatDate: function (oDate) {
            if (oDate) {
                var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "dd.MM.yyyy"
                });
                var formattedDate = oFormat.format(oDate);
                return formattedDate;
            } else {
                return oDate;
            }
        },

        removeLeadingZeros:function(oVal) {
            if(!!oVal){
                return oVal.replace(/^0+/, "") 
            }

        },
        Status:function(sValue){
            if(sValue==="P"){ 
                return "Pending";
            }else if(sValue==="A") {
                return "Approved";
            }else {
                return "Rejected";
            }
        },
        State:function(sValue){
          if(sValue === "P"){
              return "Warning";
          }else if(sValue == "A") {
             return "Success";
          }else {
             return "Error";
          }
        }

    };
    return formatter;
}, true);