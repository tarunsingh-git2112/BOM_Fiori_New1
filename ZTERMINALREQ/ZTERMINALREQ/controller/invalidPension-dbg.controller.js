var that, excelContent = [], pernr, sReqId, oUser, Submitted = 0, OtherPernr;
sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/Dialog",
  "sap/m/Label",
  "sap/m/Text",
  "sap/m/Input",
  "sap/m/Button",
  "sap/m/library",
  "sap/m/UploadCollectionParameter",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
],
	/**
	 * @param {typeof sap.ui.core.mvc.Controller} Controller
	 */
  function (Controller, JSONModel, MessageBox, Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator) {
    "use strict";
    var that, PensionLocalMDL, oPensionTypeModel, oGlobalModel;
    return Controller.extend("zterminalreq.controller.invalidPension", {
      onInit: function () {
        that = this;
        OtherPernr = "";
        this._oView = that.getView();
        this._oComponent = sap.ui.component(sap.ui.core.Component.getOwnerIdFor(this._oView));
        this._oModel = this._oComponent.getModel();
        this._oResourceBundle = this._oComponent.getModel("i18n").getResourceBundle();
        var lang = this._oComponent.getModel("i18n");
        sap.ui.getCore().setModel(lang, "i18n");

        that.getOwnerComponent().getRouter().getRoute("invalidPension").attachPatternMatched(that._onObjectMatched, that);
        var AttachmentModel = new sap.ui.model.json.JSONModel();
        AttachmentModel.setData([]);
        that.getView().setModel(AttachmentModel, "AttachmentModel");

        that.getView().byId("dpReti").attachBrowserEvent("keypress", function (oEvent) {
          if (oEvent.keyCode != 13) {
            e.preventDefault();
          }
        });
        ["iFrac1", "iFrac2", "iPert1", "iPert3", "iPert2", "iPert4"].forEach(function (item, index) {
          that.getView().byId(item).attachBrowserEvent("keypress", function (e) {
            var charCode = [48, 49, 50, 51, 52, 53, 54, 55, 56, 57];
            if (!($.inArray(e.which, charCode) >= 0)) {
              e.preventDefault();
            }
          });
        });


      },
      onPressCancel: function () {
        MessageBox.confirm(this._oResourceBundle.getText("confirmation"),
          function (keyReturn) {
            if (keyReturn == "OK") {

              that.getOwnerComponent().getRouter().navTo("Pension");
            }
            else if (keyReturn == "CANCEL") {

            }
          }
        );
      },
      fnGO: function (otherUser) {

        if (otherUser != "" && otherUser != undefined) {
          OtherPernr = otherUser;
        }
        else if (OtherPernr == undefined) {
          OtherPernr = "";
        }

        // oUser = "";
        // //     var retirementDate = "30.01.2022";

        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          oUser = fnGetuser.substring(2, 7);
        }
        else {
          oUser = "21399";
        }
        sap.ui.core.BusyIndicator.show(0);
        this.getOwnerComponent().getModel("invalidPension").read("/HeaderSet(Pernr='" + oUser + "',OtherPernr='" + OtherPernr + "')", {
          urlParameters: {
            "$expand": "Pension,AttachmentSet,Claim"
          },
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            // that.getView().byId("selection").setVisible(false);
            // that.getView().byId("main").setVisible(true);

            that.fnVisiblityNextPrev();
            var dobval = oData.Dob;

            var dateofbirth = that.dateForSap(dobval);
            var dateofbf = dateofbirth.substring(0, 10);

            // oData.Dob = dateofbirth;
            if (oData.Pension.InputFlag == "S" || oData.Claim.results.length > 0) {
              that.fnSetMode(false)
            } else if (oData.Pension.InputFlag == "D" || oData.Pension.InputFlag == "") {
              that.fnSetMode(true)
            }

            var InvHeader = new sap.ui.model.json.JSONModel(oData);
            InvHeader.setDefaultBindingMode("TwoWay");
            that.getView().byId("pgInvPension").setModel(InvHeader);
            that.getView().setModel(InvHeader, "InvHeader");
            var jModelAtt = new sap.ui.model.json.JSONModel(oData.AttachmentSet.results);
            that.getView().byId("UploadCollection").setModel(jModelAtt);
            that.getView().byId("dpdob").setText(dateofbf);

            var idClaimHistoryTable = new sap.ui.model.json.JSONModel(oData.Claim.results);
            that.getView().byId("idClaimHistoryTable").setModel(idClaimHistoryTable);
            pernr = oData.Pernr
            if (oData.Claim.results.length > 0) {
              that.getView().byId("opsSecton1").setVisible(false);
              that.getView().byId("btnNext").setVisible(false);
            }


          }.bind(this),
          error: function (oError, response) {
            sap.ui.core.BusyIndicator.hide(0);
            if (JSON.parse(oError.responseText).error.innererror.errordetails.length > 0) {
              sMsg = JSON.parse(oError.responseText).error.innererror.errordetails[0].message;
            } else {
              var sMsg = $(oError.responseText).find('message').first().text();
            }
            sap.m.MessageBox.error(sMsg);
          }.bind(this)
        });

        // } else {
        //     sap.m.MessageBox.error(this._oResourceBundle.getText("pfMan"), {
        //                     title: this._oResourceBundle.getText("Error"),
        //                 });

        // }


      },
      _onObjectMatched: function () {
        // that.fnVisiblityNextPrev();
        // that.getView().byId("selection").setVisible(true);
        // that.getView().byId("main").setVisible(false);
        that.fnGO();
      },

      fnVisiblityNextPrev: function (flag, oData) {

        for (var i = 2; i <= 4; i++) {
          var id = "obsSubSec" + i;
          that.getView().byId(id).setVisible(false);
        }
        that.getView().byId("obsSubSec1").setVisible(true);
        that.byId("opsSecton1").setSelectedSubSection("obsSubSec1");
        that.getView().byId("btnPrev").setVisible(false);

      },

      onAfterRendering: function () {
        //that.fnVisiblityNextPrev();
        // that.getView().byId("selection").setVisible(true);
        // that.getView().byId("main").setVisible(false);

        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
          pattern: "dd/MM/YYYY"
        });
        var date = oDateTimeInstance.format(new Date());
        // that.fnGO();

      },

      handleFullScreen: function () {
        var sLayout = "MidColumnFullScreen";
        that.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },

      handleExitFullScreen: function () {
        var sLayout = "TwoColumnsMidExpanded";
        that.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },

      handleClose: function () {
        var sLayout = "OneColumn";
        that.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },

      onPressNext: function () {
        var sub = that.getView().byId("opsSecton1").getSelectedSubSection();
        that.getView().byId(sub).setVisible(false);
        var num = Number(sub.substring(9, sub.length)) + 1;
        var claimModel = that.getView().byId("idClaimHistoryTable").getModel();

        var getSec = that.getView().byId("opsSecton1").getSelectedSubSection();
        var opsSecton2 = that.getView().byId("oplInvPen").getSelectedSection();
        var selSec = opsSecton2.substring(66, opsSecton2.length)
        if (selSec == "opsSecton2") {
          that.getView().byId("btnNext").setVisible(false);
          that.getView().byId("btnPrev").setVisible(false);
          that.getView().byId("oplInvPen").setSelectedSection("opsSecton1");
          that.getView().byId("opsSecton1").setSelectedSubSection("obsSubSec1");
          that.getView().byId("btnNext").firePress();
        }
        if (num === 4) {
          if (claimModel.oData.length == 0 && Submitted == 0) {
            that.getView().byId("btnSubmit").setVisible(true);
            that.getView().byId("btnSave").setVisible(true);
            that.getView().byId("btnCancel").setVisible(true);
            that.getView().byId("btnPreview").setVisible(true);
          }
          that.getView().byId("btnNext").setVisible(false);
          var id = "obsSubSec" + num;
          that.getView().byId(id).setVisible(true);
          var sub = that.getView().byId("opsSecton1").setSelectedSubSection(id);

        } else if (num <= 3 && num > 0) {
          var id = "obsSubSec" + num;
          if (that.getView().byId(id) != undefined) {
            that.getView().byId(id).setVisible(true);
            if (num === 1) {
              that.getView().byId("btnPrev").setVisible(false)
            }
            else {
              that.getView().byId("btnPrev").setVisible(true);
            }
            var sub = that.getView().byId("opsSecton1").setSelectedSubSection(id);
          }
          that.getView().byId("btnSubmit").setVisible(false);
          that.getView().byId("btnSave").setVisible(false);
          that.getView().byId("btnCancel").setVisible(false);
          that.getView().byId("btnPreview").setVisible(false);
          that.getView().byId("btnNext").setVisible(true);
          if (getSec == "obsSubSec4") {
            that.getView().byId("btnNext").setVisible(false);
          }
        }


        // if( claimModel.length> 0)
        // {
        //     that.getView().byId("btnSubmit").setVisible(false);
        //     that.getView().byId("btnSave").setVisible(false);
        //     that.getView().byId("btnCancel").setVisible(false);
        //     that.getView().byId("btnPreview").setVisible(false);
        // }
      },
      onPressPrevious: function () {
        that.getView().byId("btnSubmit").setVisible(false);
        that.getView().byId("btnSave").setVisible(false);
        that.getView().byId("btnCancel").setVisible(false);
        that.getView().byId("btnPreview").setVisible(false);
        var sub = that.getView().byId("opsSecton1").getSelectedSubSection();
        if (sub == null) {
          // that.getView().byId("selection").setVisible(true);
          // that.getView().byId("main").setVisible(false);

        } else {
          var num = Number(sub.substring(9, sub.length)) - 1;
          that.getView().byId("obsSubSec1").setVisible(false);
          that.getView().byId("obsSubSec2").setVisible(false);
          that.getView().byId("obsSubSec3").setVisible(false);
          that.getView().byId("obsSubSec4").setVisible(false);

          switch (num) {
            case 0:
              // that.getView().byId("selection").setVisible(true);
              // that.getView().byId("main").setVisible(false);
              that.getOwnerComponent().getRouter().navTo("Pension");
              break;
            case 1:

              var id = "obsSubSec" + num;
              that.getView().byId(id).setVisible(true);
              that.getView().byId("btnPreview").setVisible(false);
              var sub = that.getView().byId("opsSecton1").setSelectedSubSection(id);

              break;
            default:
              var id = "obsSubSec" + num;
              that.getView().byId(id).setVisible(true);
              var sub = that.getView().byId("opsSecton1").setSelectedSubSection(id);
              that.getView().byId("btnNext").setVisible(true);
              break
          };
        }
      },
      fnSetMode: function (mode) {
        //dpReti
        ["iApCop", "iFrac1", "iFrac2", "iPrefe",
          "iPensn", "iPert1", "iPert3", "iPert2", "iPert4",
          "iGran1", "iGran2", "iGran3", "iGran4",
          "iGran5", "iGran6", "iGran7", "iGran8",
          "iGran9", "iGra10", "iPlace", "iAddress", "dpP1Dt", "dpP3Dt"].forEach(function (item) {

            that.getView().byId(item).setEditable(mode);
          });

        that.getView().byId("btnSubmit").setVisible(mode);
        that.getView().byId("btnSave").setVisible(mode);
        that.getView().byId("btnCancel").setVisible(mode);
        that.getView().byId("btnPreview").setVisible(mode);
        that.getView().byId("UploadCollection").setUploadEnabled(mode);
        that.getView().byId("btnNext").setVisible(true);
        that.getView().byId("btnPrev").setVisible(true);
        that.getView().byId("oplInvPen").setSelectedSection("opsSecton1");
      },

      onChange: function (oEvent) {

        var updColl = this.getView().byId("UploadCollection");
        var oDataModel = that.getView().byId("pgInvPension").getModel();
        sap.ui.core.BusyIndicator.show(0);
        var fileName = oEvent.getParameter("files")[0].name;
        var fileType = oEvent.getParameter("files")[0].type;

        var oUploadCollection = oEvent.getSource();
        var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        //oDataModel.refreshSecurityToken();
        // Header Token
        var oCustomerHeaderToken = new UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel"
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        var customerHeaderSlug = new UploadCollectionParameter({
          name: "slug",
          value: encodeURIComponent(fileName)
        });
        updColl.addHeaderParameter(customerHeaderSlug);

        var customerHeaderAccept = new UploadCollectionParameter({
          name: "Accept",
          value: "application/json"
        });
        var customerHeaderRequest = new UploadCollectionParameter({
          name: "X-Requested-With",
          value: "X"
        });
        updColl.addHeaderParameter(customerHeaderAccept);
        updColl.addHeaderParameter(customerHeaderRequest);

      },


      submitAttachments: function () {

        var arrData = [];
        //Attachments
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        //Remove deleted Attachments
        var UI_items = oUploadCollection.getItems();
        var oModelData = this.getView().byId("pgInvPension").getModel().getData();
        if (oModelData.AttachmentSet.results.length > 0) {
          for (var i = 0; i < oModelData.AttachmentSet.results.length; i++) {
            var attachFound = false;
            var oModelData_fileName = oModelData.AttachmentSet.results[i].Fname;
            for (var j = 0; j < UI_items.length; j++) {
              if (oModelData.AttachmentSet.results[i].Fname == UI_items[j].getFileName()) {
                attachFound = true;
              }
            }
            if (attachFound == false) {
              oModelData.AttachmentSet.results.splice(i, 1);
            }
          }
        }

        //final attachment list - to be pushed with payload
        var oModel = this.getView().byId("pgInvPension").getModel();
        var oModelData = oModel.getData();
        var aFinalAttachArray = [];
        for (var k = 0; k < oModelData.AttachmentSet.results.length; k++) {
          var oDatTime1 = new Date();
          var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd.MM.yyyy",
          });
          var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "HH:mm:ss",
          });
          var oDate = oFormatDate.format(oDatTime1);
          var oTime = oFormatTime.format(oDatTime1);
          sReqId = oModel.oData.Pension.RequestId;
          var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "yyyyMMddHHmmss"
          });
          var date = oDateTimeInstance.format(new Date());
          if (!sReqId) {
            sReqId = "IP" + oDateTimeInstance.format(new Date()) + pernr;
          }
          var date11 = that.dateForSap(oDatTime1);
          var aAttachObj = {
            Pernr: pernr,
            CreateDate: null,
            CreateTime: oTime.toString(),
            // AppName: "InvPension",
            FileName: oModelData.AttachmentSet.results[k].Fname,
            Value: oModelData.AttachmentSet.results[k].Fdata,
            MimeType: oModelData.AttachmentSet.results[k].Ftype,
            Uri: ""
            //Slart: ""
          };
          aFinalAttachArray.push(aAttachObj);
        }

        return aFinalAttachArray;


      },

      // _fcreateSuccess: function (oData, response) {
      //     sap.ui.core.BusyIndicator.hide();

      //     if (response.statusCode == "201") {
      //         // that.onStartUpload(); //upload Attachment 
      //         // sap.m.MessageToast.show("Request Submitted and sent for approval");
      //         sap.m.MessageBox.success("Request: " + sReqId + " submitted and sent for approval", {
      //             title: "Success",
      //             actions: [MessageBox.Action.OK],
      //             emphasizedAction: sap.m.MessageBox.Action.OK,
      //             onClose: function (oAction) {
      //                 if (oAction === "OK") {
      //                     that.onPressCancel(); //clearing the fields,post submission

      //                     //Refreshing Eligibility - post submission


      //                 }
      //             }
      //         });
      //         // that.onSetDependentJsonModel();
      //         // that.getOwnerComponent().getRouter().navTo("RouteView1");
      //     } else {
      //         sap.m.MessageBox.error("Error Occured at backend", {
      //             title: "Error",
      //         });
      //     }


      // },
      //Validations and conversion

      dateForSap: function (inDate) {
        var tdDt = new Date(inDate);
        var h = tdDt.getUTCHours();
        var min = tdDt.getUTCMinutes() + 1;
        var sec = tdDt.getUTCSeconds() + 1;

        var uDtYyyy = '';
        var year = '';
        var mth = '';
        var day = '';
        var month = '';
        var fDay = '';
        year = tdDt.getFullYear();
        mth = tdDt.getMonth();
        day = tdDt.getDate();

        if (mth < 10) {
          month = (+(mth) + 1);
          if (month < 10) {
            month = "0" + month;
          }
        } else
          month = "" + (+(mth) + 1);
        if (day < 10)
          fDay = '0' + day;
        else
          fDay = "" + day;
        uDtYyyy = year + "-" + month + "-" + fDay;

        var outDate = uDtYyyy + "T" + h + ":" + min + ":" + sec;
        return outDate;
      },
      fnCheckMand: function () {
        var returnPara = 0;
        //dpReti
        ["iApCop", "iFrac1", "iFrac2", "iPrefe", "iPensn", "iPert1", "iPert3", "iPert2", "iPert4"].forEach(function (item) {
          if (that.getView().byId(item).getValue() == null || that.getView().byId(item).getValue() == "") {
            that.getView().byId(item).setValueState("Error");
          }
        });

        ["iApCop", "iFrac1", "iFrac2", "iPrefe", "iPensn", "iPert1", "iPert3", "iPert2", "iPert4",].forEach(function (item) {
          if (that.getView().byId(item).getValueState() == "Error") {
            returnPara = 1;

          }
        });

        return returnPara;

      },
      fnGetAge: function (oEvent) {
        var Id = oEvent.getSource().getId();

        var d = that.getView().byId(Id).getDateValue();
        var n = d.getFullYear();
        function getAge(birthYear) {
          var currentDate = new Date();
          var currentYear = currentDate.getFullYear();
          var age = currentYear - birthYear;
          return age;
        }
        var calculatedAge = getAge(n);
        if (Id.substring(Id.length, 65) === "dpP1Dt") {
          that.getView().byId("iPert1").setValue(Number(calculatedAge));
        } else if (Id.substring(Id.length, 65) === "dpP3Dt") {
          that.getView().byId("iPert3").setValue(Number(calculatedAge));
        }
      },
      validateFraction: function () {
        var numerator = this.getView().byId("iFrac1").getValue();
        var denominator = this.getView().byId("iFrac2").getValue();

        if (Math.abs(numerator / denominator) < 1) {
          return true;
        } else {
          return false;
        }

      },
      fnlivehange: function (oEvent) {
        var Id = oEvent.getSource().getId();
        if (that.getView().byId(Id).getValue() != "" || that.getView().byId(Id).getValue() != null) {
          that.getView().byId(Id).setValueState("None")
        }

      },
      setDateforSap: function (jModel) {
        if (that.getView().byId("dpReti").getDateValue() != null || that.getView().byId("dpReti").getDateValue() != "") {
          jModel.oData.Pension.RetirementDate = that.dateForSap(that.getView().byId("dpReti").getDateValue());
        } else {
          jModel.oData.Pension.RetirementDate = null;
        }
        // FatherDeath
        if (jModel.oData.Dob != null || jModel.oData.Dob != "") {
          jModel.oData.Dob = that.dateForSap(that.getView().byId("ldob").getText());
        } else {
          jModel.oData.Dob = null;
        }
        if (that.getView().byId("dpP1Dt").getDateValue() != null || that.getView().byId("dpP1Dt").getDateValue() != "") {
          jModel.oData.Pension.FatherDOB = that.dateForSap(that.getView().byId("dpP1Dt").getDateValue());
        } else {
          jModel.oData.Pension.FatherDOB = null;
        }
        if (that.getView().byId("dpP3Dt").getDateValue() != null || that.getView().byId("dpP3Dt").getDateValue() != "") {
          jModel.oData.Pension.MotherDOB = that.dateForSap(that.getView().byId("dpP3Dt").getDateValue());
        } else {
          jModel.oData.Pension.MotherDOB = null;
        }

        // if(jModel.oData.Approver3Date != null || jModel.oData.Approver3Date != ""  )
        // {
        // jModel.oData.Approver3Date = that.dateForSap(jModel.oData.Approver3Date);
        // }
        // if(jModel.oData.Approver4Date != null || jModel.oData.Approver4Date != ""  )
        // {
        // jModel.oData.Approver4Date = that.dateForSap(jModel.oData.Approver4Date);
        // }
        if (that.getView().byId("dpSvDt").getDateValue() != null || that.getView().byId("dpSvDt").getDateValue() != "") {
          jModel.oData.Pension.ApplicantDateOfBirth = that.dateForSap(that.getView().byId("dpSvDt").getDateValue());
        } else {
          jModel.oData.Pension.ApplicantDateOfBirth = null;
        }
        jModel.oData.Pension.FatherDeath = null;
        jModel.oData.Pension.MotherDeath = null;
        // if(jModel.oData.SignatureDate != null || jModel.oData.SignatureDate != ""  )
        // {
        // jModel.oData.SignatureDate = that.dateForSap(jModel.oData.SignatureDate);
        // }

        return jModel;
      },

      // Posting data to backend system
      onSubmit: function () {
        var InputFlag = "S";
        var para = that.fnCheckMand();
        if (para == 0) {
          that.onCreateRequest(InputFlag);
        } else {
          sap.m.MessageBox.show(this._oResourceBundle.getText("ErrorMan"), {
            icon: sap.m.MessageBox.Icon.ERROR,
            title: this._oResourceBundle.getText("Error")
          });
          return 0;
        }
      },

      onSave: function () {
        var InputFlag = "D";
        that.onCreateRequest(InputFlag);
      },
      onPressPreview: function () {
        var InputFlag = "P";

        that.onCreateRequest(InputFlag);
      },
      onCreateRequest: function (InputFlag) {
        // that.getView().byId("pgInvPension").setModel(InvHeader);       
        var SubModel = that.getView().byId("pgInvPension").getModel();
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);
        sReqId = jModel.oData.Pension.RequestId;
        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
          pattern: "yyyyMMddHHmmss"
        });
        var date = oDateTimeInstance.format(new Date());


        if (!sReqId) {

          if (oUser !== "")
            sReqId = "IP" + oDateTimeInstance.format(new Date()) + oUser;
          if (OtherPernr !== "")
            sReqId = "IP" + oDateTimeInstance.format(new Date()) + OtherPernr;
        }
        that.setDateforSap(jModel);
        var AttachmentSet = that.submitAttachments();
        jModel.oData.AttachmentSet = AttachmentSet;
        jModel.oData.Pension.RequestId = sReqId;
        jModel.oData.Pension.FractionPension = Number(jModel.oData.Pension.FractionPension);
        jModel.oData.Pension.FractionPension2 = Number(jModel.oData.Pension.FractionPension2);
        jModel.oData.Pension.FatherAge = Number(jModel.oData.Pension.FatherAge);
        jModel.oData.Pension.MotherAge = Number(jModel.oData.Pension.MotherAge);
        jModel.oData.Pension.FatherDeath = Number(jModel.oData.Pension.FatherDeath);
        jModel.oData.Pension.MotherDeath = Number(jModel.oData.Pension.MotherDeath);
        jModel.oData.Pension.InputFlag = InputFlag;
        jModel.oData.Pension.OtherPernr = OtherPernr;
        jModel.oData.Pension.Pernr = oUser;
        // jModel.oData.Claim=[];
        sap.ui.core.BusyIndicator.show();
        this.getOwnerComponent().getModel("invalidPension").create("/HeaderSet", jModel.oData, {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide(0);
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;


            // that.getView().byId("btnSubmit").setVisible(false);
            // that.getView().byId("btnSave").setVisible(false);
            // that.getView().byId("btnCancel").setVisible(false);
            // that.getView().byId("btnPreview").setVisible(false);


            if (InputFlag === "S") {
              sap.m.MessageBox.success(
                this._oResourceBundle.getText("succ1") + oData.Pension.RequestId + " : " + this._oResourceBundle.getText("succ2"), {
                styleClass: bCompact ? "sapUiSizeCompact" : ""
              });
              Submitted = 1;
              that.fnSetMode(false); // "Pass mode para as true for editable and false for non editable"
              that.getOwnerComponent().getRouter().navTo("Pension");

            } else if (InputFlag === "D") {
              sap.m.MessageBox.success(
                this._oResourceBundle.getText("succ1") + oData.Pension.RequestId + " : " + this._oResourceBundle.getText("succ3"), {
                styleClass: bCompact ? "sapUiSizeCompact" : ""
              });
            } else if (InputFlag === "P") {
              var opdfViewer = new sap.m.PDFViewer();
              var sServiceURL = this.getOwnerComponent().getModel("invalidPension").sServiceUrl;
              var sSource = sServiceURL + "/AttachmentSet(Pernr='',RequestId='" + oData.Pension.RequestId + "')/$value";
              opdfViewer.setSource(sSource);
              opdfViewer.setTitle(this._oResourceBundle.getText("titleInvPension"));
              opdfViewer.open();
            }
          }.bind(this),
          error: function (oError) {
            sap.ui.core.BusyIndicator.hide(0);
            if (JSON.parse(oError.responseText).error.innererror.errordetails.length > 0) {
              sMsg = JSON.parse(oError.responseText).error.innererror.errordetails[0].message;
            } else {
              var sMsg = $(oError.responseText).find('message').first().text();
            }
            sap.m.MessageBox.error(sMsg);
          }.bind(this)
        })

      },

      //Attachment

      //upload Collection

      onAttachmentPress: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel"
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        //files with same name - not allowed
        var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        var uploadedFileNam = fileContent.name;
        var UI_items = oEvent.getSource().getItems();
        for (var a = 0; a < UI_items.length; a++) {
          if (uploadedFileNam == UI_items[a].getFileName()) {
            var msg = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
            MessageBox.success(msg, {
              title: "Information"
            });
            oEvent.getSource().removeItem(a);
            return;
          }
        }

        sap.m.MessageToast.show("File Selected");
        // For Files to base64 string array-----
        //	var j = 0;
        //	var filedata = [];
        var excelContent = [];
        that = this;
        if (window.File && window.FileReader && window.FileList && window.Blob) {
          // var viewId = this.getView().getId();
          // var b = document.getElementById(viewId + "--UploadCollection");
          //	b.addEventListener('change', handleFileSelect, false);
          this.handleFileSelectF(oEvent);
        } else {
          //alert('The File APIs are not fully supported in this browser.');
        }
      },



      onFileDeletedF: function (oEvent) {
        MessageToast.show("Event fileDeleted triggered");
      },

      onStartUploadF: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";

        var UI_items = oUploadCollection.getItems();
        var oModelData = this.getView().getModel("ProjectData").getData();
        if (oModelData.AttachmentSet.results.length > 0) {
          for (var i = 0; i < oModelData.AttachmentSet.results.length; i++) {
            var attachFound = false;
            var oModelData_fileName = oModelData.AttachmentSet.results[i].FileContent.name;
            for (var j = 0; j < UI_items.length; j++) {
              if (oModelData.AttachmentSet.results[i].FileContent.name == UI_items[j].getFileName()) {
                attachFound = true;
              }
            }
            if (attachFound == false) {
              oModelData.AttachmentSet.results.splice(i, 1);
            }
          }
        }

        if (cFiles > 0) {
          oUploadCollection.upload();
          //MessageToast.show("Method Upload is called (" + uploadInfo + ")");
          // MessageBox.information("Uploaded " + uploadInfo);
        }
      },

      onBeforeUploadStartsF: function (oEvent) {
        var oModel = that.getView().byId("pgInvPension").getModel();
        var oModelData = oModel.getData();
        var iLength = oModelData.AttachmentSet.results.length;
        for (var k = 0; k < iLength; k++) {
          var p = 0;
          // Header Slug
          var oCustomerHeaderSlug = new UploadCollectionParameter({
            name: "slug",
            value: oEvent.getParameter("fileName")
          });
          oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
          var that = this;
          var i = this.getView().getModel();
          var c = new sap.m.UploadCollectionParameter({
            name: "x-csrf-token",
            value: i.getSecurityToken()
          });
          this.token = c.getProperty("value");
          // this.slug = oModelData.Pernr + "," + oModelData.SelectedAddressKey + "," + oModelData.OtherPernr + "," + oModelData.Attachments[k].FileContent.name;
          this.slug = sPernr + "|" + oModelData.AttachmentSet.results[k].FileContent.name + "|" + sReqId;
          var e = {
            "x-csrf-token": this.token,
            slug: this.slug
          };
          sap.ui.core.BusyIndicator.show(0);
          jQuery.ajax({
            type: "POST",
            url: this.getOwnerComponent().getModel("invalidPension").sServiceUrl + "/AttachmentSet",
            headers: e,
            cache: false,
            contentType: false,
            processData: false,
            data: oModelData.AttachmentSet.results[k].FileContent,
            async: true,
            success: function (e) {
              p++;
              // if (iLength === p) {
              sap.ui.core.BusyIndicator.hide();
              oModelData.AttachmentSet.results = [];
              // MessageToast.show("Uploaded successfully");
              // }
            },
            error: function (e) {
              sap.ui.core.BusyIndicator.hide();
              var o = new DOMParser;
              var a = o.parseFromString(e.responseText, "application/xml");
              MessageToast.show(a.documentElement.textContent);
              //d.getView().getModel("ProjectData").getData().Description = "";
              //d.getView().getModel("ProjectData").refresh(true);
            }
          })
        }
      },

      onUploadCompleteF: function (oEvent) {
        var sUploadedFileName = oEvent.getParameter("files")[0].fileName;
        setTimeout(function () {
          var oUploadCollection = this.getView().byId("UploadCollection");

          for (var i = 0; i < oUploadCollection.getItems().length; i++) {
            if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
              oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
              break;
            }
          }

          // delay the success message in order to see other messages before
          // MessageToast.show("Event uploadComplete triggered");
        }.bind(this), 8000);
      },

      onSelectChangeF: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.setShowSeparators(oEvent.getParameters().selectedItem.getProperty("key"));
      },

      //Payload Attachment
      onAttachmentPressF: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel"
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        //files with same name - not allowed
        var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        var uploadedFileNam = fileContent.name;
        var UI_items = oEvent.getSource().getItems();
        for (var a = 0; a < UI_items.length; a++) {
          if (uploadedFileNam == UI_items[a].getFileName()) {
            var msg = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
            MessageBox.success(msg, {
              title: "Information"
            });
            oEvent.getSource().removeItem(a);
            return;
          }
        }

        sap.m.MessageToast.show("File Selected");
        // For Files to base64 string array-----
        //	var j = 0;
        //	var filedata = [];
        var excelContent = [];
        that = this;
        if (window.File && window.FileReader && window.FileList && window.Blob) {
          // var viewId = this.getView().getId();
          // var b = document.getElementById(viewId + "--UploadCollection");
          //	b.addEventListener('change', handleFileSelect, false);
          this.handleFileSelectF(oEvent);
        } else {
          //alert('The File APIs are not fully supported in this browser.');
        }
      },

      handleFileSelectF: function (evt) {
        var ftype1;
        var filedata = [];
        var j = 0;
        //	var files = evt.target.files;
        var files = evt.getParameters().files;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          var reader = new FileReader();
          var Linum = j;
          /*	var fname = files.item(name).name;
              var fileName = files.item(name).name;
              var ftype = files.item(name).type;*/
          var fname = file.name;
          var ftype = file.type;

          if (ftype === "image/jpeg") {
            ftype1 = ".JPG";
          } else if (ftype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
            ftype1 = ".xlsx";
          } else if (ftype === "application/kswps") {
            ftype1 = ".PDF";
          } else {
            ftype1 = ftype;
          }
          reader.onload = function (readerEvt) {
            var binaryString;
            if (!readerEvt) {
              binaryString = reader.content;
            } else {
              binaryString = readerEvt.target.result;
            }
            var base64 = btoa(binaryString);
            var xfdata = {
              Linum: Linum.toString(),
              Fname: fname.toString(),
              Ftype: ftype1.toString(),
              Fdata: base64
            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var oModel = that.getView().byId("pgInvPension").getModel();
            var oModelData = oModel.getData();
            oModelData.AttachmentSet.results.push(xfdata);
          };
          if (FileReader.prototype.readAsBinaryString === undefined) {
            FileReader.prototype.readAsBinaryString = function (
              fileData) {
              var binary = "";
              var pt = this;
              var reader = new FileReader();
              reader.onload = function (readerEvt) {
                var bytes = new Uint8Array(
                  reader.result);
                var length = bytes.byteLength;
                for (var i = 0; i < length; i++) {
                  binary += String.fromCharCode(bytes[i]);
                }
                pt.content = binary;
                $(pt).trigger('onload');
              };
              reader.readAsArrayBuffer(fileData);
              excelContent.push(filedata);
              //		var fileName = filedata[0].Fname;

            };
          }
          reader.readAsBinaryString(file);
          j = j + 1;

        }
      },
      // Get details of other user
      onPressSwitchUser: function (oEvent) {
        MasterView.onPressSwitchUser(oEvent, this, "InvHeader");
      },
    });
  });
