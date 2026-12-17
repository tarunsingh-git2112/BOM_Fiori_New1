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
  "sap/ui/model/FilterOperator",
  "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
  "zterminalreq/model/formatter"
],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, JSONModel, MessageBox, Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator, ValueHelpDialog, formatter) {
    "use strict";
    var that, oDataModel, oHistoryModel, AttachModel, sPernr, sOthersPernr, sflag, sReqId;
    return Controller.extend("zterminalreq.controller.RetireeCom", {
      onInit: function () {
        that = this;
        this.getOwnerComponent().getRouter().getRoute("RetireeCom").attachPatternMatched(this._onObjectMatched, this);
      },

      _onObjectMatched: function () {

        this.getView().byId("idExitFull").setVisible(false);

        //Attachment model for "Upload Medical Certificate"

        AttachModel = new sap.ui.model.json.JSONModel();
        AttachModel.setData([]);
        this.getView().setModel(AttachModel, "AttachModel");


        //Main data model
        oDataModel = new sap.ui.model.json.JSONModel();
        that.getView().setModel(oDataModel, "oDataModel");
        oDataModel.setDefaultBindingMode("TwoWay");

        oHistoryModel = new sap.ui.model.json.JSONModel();
        that.getView().setModel(oHistoryModel, "oHistoryModel");
        oHistoryModel.setDefaultBindingMode("TwoWay");


        // sPernr = "16987";
        // sPernr = "17044";
        sOthersPernr = "";

        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          if(fnGetuser !== "DEFAULT_USER"){
          sPernr = fnGetuser.substring(2, 7);
          }
          else {
            sPernr = "25591";
          }
        }
        else {
          sPernr = "25591";
        }

        that.oDataFetch(sPernr, sOthersPernr);

      },


      //Main get call function for header details
      oDataFetch: function (sPernr, sOthersPernr) {
        
        if(sOthersPernr) {
          sPernr = sOthersPernr;
        }

        sap.ui.core.BusyIndicator.show(0);
        var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");

        oBackEndModel.read("/CommutationSet(Reqid='',Pernr='" + sPernr + "')", {
          urlParameters: {
            "$expand": "Attachments"
          },
          success: (that.getDetailsSuccess),

          error: (that._fBackEndInvocationError)
        });
      },

      //Header details success fn
      getDetailsSuccess: function (oData) {
        sap.ui.core.BusyIndicator.hide();

        that.getView().getModel("oDataModel").setData(oData);

        //Removing intial zeros from PF in Header 
        var HeaderPF1 = that.getView().getModel("oDataModel").getProperty("/Pernr");
        var HeaderPF = HeaderPF1.substring(3, 8);
        that.getView().getModel("oDataModel").setProperty("/Pernr", HeaderPF);

      },

      //Change event fn on tab selection
      onChangeSection: function (oEvent) {
        var oTitle = oEvent.getParameters().section._sInternalTitle;

        if (oTitle == "Retiree Commutation" || oTitle == "RETIREE COMMUTATION") {
          this.getView().byId("idSubmit").setVisible(true);

          that.oDataFetch();
        }

        if (oTitle == "Claim History" || oTitle == "CLAIM HISTORY") {
          this.getView().byId("idSubmit").setVisible(false);
          if(sOthersPernr) {
            sPernr = sOthersPernr;
          }
          // sflag = "REQHIS";
          var aFilters = [];
          aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
          // aFilters.push(new sap.ui.model.Filter("ScreenType", sap.ui.model.FilterOperator.EQ, sflag));

          var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");
          sap.ui.core.BusyIndicator.show(0);

          //Claim History Table - Read call
          oBackEndModel.read("/CommutationSet()", {

            filters: aFilters,
            success: (this._fGetClaimHisTSuccess),
            error: (this._fBackEndInvocationError)
          });
        }
      },

      //Success fn for history table
      _fGetClaimHisTSuccess: function (oData) {
        sap.ui.core.BusyIndicator.hide();
        that.getView().getModel("oHistoryModel").setData(oData.results);
        that.getView().getModel("oHistoryModel").updateBindings();
      },


      //Payload Attachment
      onAttachmentPress: function (oEvent) {

        var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        oEvent.getSource().removeAllItems(); //Not allowing multiple file upload

        var oUploadCollection = oEvent.getSource();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel"
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        sap.m.MessageToast.show("File Selected");
        that = this;

        if (window.File && window.FileReader && window.FileList && window.Blob) {
          this.handleFileSelect(oEvent);
        } else {
        }
      },

      handleFileSelect: function (evt) {
        var ftype1;
        var filedata = [];
        var j = 0;
        var files = evt.getParameters().files;

        for (var i = 0; i < files.length; i++) {

          var file = files[i];
          var reader = new FileReader();
          // var Linum = j;
          var fname = file.name;
          var ftype = file.type;

          // if (ftype === "image/jpeg") {
          //   ftype1 = "image/jpg";

          // } else if (ftype === "application/kswps") {
          //   ftype1 = ".PDF";
          // } else {
          ftype1 = ftype;
          // }

          reader.onload = function (readerEvt) {

            var binaryString;
            if (!readerEvt) {
              binaryString = reader.content;
            } else {
              binaryString = readerEvt.target.result;
            }
            var base64 = btoa(binaryString);
            var xfdata = {
              Reqid: sReqId,
              Pernr: sPernr,
              FileName: fname.toString(),
              MimeType: ftype1.toString(),
              Value: base64

            };
            filedata.push(xfdata);

            oDataModel.oData.Attachments.results.push(xfdata);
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

            };
          }
          reader.readAsBinaryString(file);
          j = j + 1;

        }
      },

      //Different functions based on upload collection.
      onAttachItemOpen: function (oEvent) {
        var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
        // window.open(obj.Uri);
        var Media = obj.__metadata.media_src;
        var sMedia = Media.substring(Media.indexOf("/sap/"), Media.length);
        window.open(sMedia);
      },


      //Delete Files from Attachment
      onDeleteFileItem: function (oEvent) {

        if (oDataModel.oData.Attachments.results.length > 0) {
          for (var i = 0; i < oDataModel.oData.Attachments.results.length; i++) {
            if (oDataModel.oData.Attachments.results[i].FileName == oEvent.getSource().getFileName()) {
              oDataModel.oData.Attachments.results.splice(i, 1);

            }
          }
        }

        oDataModel.refresh();
        oDataModel.updateBindings()

      },


      //Fractions validation
      onChangeFraction: function (oEvent) {
        var numerator = this.getView().getModel("oDataModel").getProperty("/Fraction1");
        var denominator = this.getView().getModel("oDataModel").getProperty("/Fraction2");
        if (isNaN(numerator)) {
          this.getView().byId("idNumerator").setValueState("Error");
          var sMessage =
            "Please enter a valid number in the numerator";
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          // var numerator = this.getView().getModel("oDataModel").setProperty("/Fraction1", "");


        } else {
          if (isNaN(denominator)) {
            this.getView().byId("idDenominator").setValueState("Error");
            var sMessage =
              "Please enter a valid number in the denominator";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            // var denominator = this.getView().getModel("oDataModel").setProperty("/Fraction2", "");

          } else {
            if ((numerator) && (denominator)) {
              if (Math.abs(numerator / denominator) > (1 / 3)) {
                this.getView().byId("idNumerator").setValueState("Error");
                this.getView().byId("idDenominator").setValueState("Error");
                var sMessage =
                  "Commuted pension can't exceed 1/3 rd of the total pension.";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
                // var numerator = this.getView().getModel("oDataModel").setProperty("/Fraction1", "");
                // var denominator = this.getView().getModel("oDataModel").setProperty("/Fraction2", "");

              } else {
                this.getView().byId("idNumerator").setValueState("None");
                this.getView().byId("idDenominator").setValueState("None");
              }
            }
          }
        }
      },

      //Date format
      dateForSap: function (exFormatDate) {
        if (exFormatDate !== undefined) {
          var inDate = new Date(exFormatDate)
          if (inDate.getFullYear() !== 1970) {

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
          }
        }
      },

      //Payload fn
      onPressSubmit: function (oEvent) {
        this.getView().byId("idSubmit").setEnabled(false);


        var dataModel = this.getView().getModel("oDataModel");
        var jModel = new sap.ui.model.json.JSONModel();
        var Data = dataModel.getData();
        Data = dataModel.getJSON();
        jModel.setJSON(Data);



        //Req ID
        var oDatTime1 = new Date();
        var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
          pattern: "yyyyMMddHHmmss",
        });
        var oDatTime = oFormatDate.format(oDatTime1);
        sReqId = "RC" + oDatTime + sPernr;
        //End

        jModel.oData.Reqid = sReqId;
        jModel.oData.ReqStatus = "Pending"
        jModel.oData.DateOfBirth = this.dateForSap(jModel.oData.DateOfBirth);
        jModel.oData.ReqDate = this.dateForSap(jModel.oData.ReqDate);



        var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");
        oBackEndModel.setUseBatch(false);
        sap.ui.core.BusyIndicator.show(0);
        oBackEndModel.create("/CommutationSet", jModel.oData, {
          success: jQuery.proxy(this._fcreateSuccess, this),
          error: jQuery.proxy(this._fBackEndInvocationError, this)
        });

      },


      //Success fn for create call
      _fcreateSuccess: function (oData, response) {
        sap.ui.core.BusyIndicator.hide();
        this.getView().byId("idSubmit").setEnabled(true);

        if (response.statusCode == "201") {
          // sap.m.MessageBox.success("Request: " + sReqId + " submitted and sent for approval", {
          sap.m.MessageBox.success("Request has been submitted", {
            title: "Success",
            actions: [MessageBox.Action.OK],
            emphasizedAction: sap.m.MessageBox.Action.OK,
            onClose: function (oAction) {
              if (oAction === "OK") {
                // that.onPressCancel();
              }
            }
          });
        } else {
          sap.m.MessageBox.error("Error Occured at backend", {
            title: "Error",
          });
        }

      },


      onPressSelfUser: function () {
        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          if(fnGetuser !== "DEFAULT_USER"){
            sPernr = fnGetuser.substring(2, 7);
            }
            else {
              sPernr = "25591";
            }
        }
        else {
          sPernr = "25591";
        }
        var sOthersPernr = "";
        this.oDataFetch(sPernr, sOthersPernr);
      },

      onPressSwitchUser: function (oEvent) {
        MasterView.onPressSwitchUser(oEvent, this, "oDataModel");
      },

      handleFullScreen: function () {
        var sLayout = "MidColumnFullScreen";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().byId("idFull").setVisible(false);
        this.getView().byId("idExitFull").setVisible(true);
      },

      handleExitFullScreen: function () {
        var sLayout = "TwoColumnsMidExpanded";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().byId("idFull").setVisible(true);
        this.getView().byId("idExitFull").setVisible(false);
      },

      handleClose: function () {
        var sLayout = "OneColumn";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },


      //Error fn
      _fBackEndInvocationError: function (oData, response) {
        sap.ui.core.BusyIndicator.hide();
        var sMsg;
        if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
          sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
        } else {
          sMsg = oData.responseText;
        }
        sap.m.MessageBox.error(sMsg);
      },

    });
  });
