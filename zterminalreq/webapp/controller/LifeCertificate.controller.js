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
  "sap/ui/model/FilterOperator",
  "zterminalreq/model/formatter",
  'sap/ui/core/Fragment'
],
	/**
	 * @param {typeof sap.ui.core.mvc.Controller} Controller
	 */
  function (Controller, JSONModel, MessageBox, PerId, Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator, formatter) {
    "use strict";

    var that, PensionLocalMDL, oPensionTypeModel, oGlobalModel, excelContent = [];

    return Controller.extend("zterminalreq.controller.LifeCertificate", {
      formatter: formatter,
      onInit: function () {
        that = this;
        OtherPernr = "";
        this._oView = that.getView();
        this._oComponent = sap.ui.component(sap.ui.core.Component.getOwnerIdFor(this._oView));
        this._oModel = this._oComponent.getModel();
        this._oResourceBundle = this._oComponent.getModel("i18n").getResourceBundle();
        var lang = this._oComponent.getModel("i18n");
        sap.ui.getCore().setModel(lang, "i18n");
        that.getOwnerComponent().getRouter().getRoute("LifeCertificate").attachPatternMatched(that._onObjectMatched, that);
        var AttachmentModel = new sap.ui.model.json.JSONModel();
        AttachmentModel.setData([]);
        that.getView().setModel(AttachmentModel, "AttachmentModel");
        this._oMultiInput = this.getView().byId("idPFNo");

      },

      _onObjectMatched: function () {
        var lifeCertificateLocalMDL = new sap.ui.model.json.JSONModel();
        lifeCertificateLocalMDL.setData([]);
        this.getView().setModel(lifeCertificateLocalMDL, "lifeCertificateLocalMDL");
        
        var AttachModel = new sap.ui.model.json.JSONModel();
        AttachModel.setData([]);
        this.getView().setModel(AttachModel, "AttachModel");
        var obj = {
          "Attachments": []
        };
        var oModel = new JSONModel(obj);
        this.getView().setModel(oModel, "ProjectData");
        var historyMDL = new sap.ui.model.json.JSONModel();
        historyMDL.setData([]);
        this.getView().setModel(historyMDL, "historyMDL");
        var valueHelpMDL = new sap.ui.model.json.JSONModel();
        valueHelpMDL.setData([]);
        this.getView().setModel(valueHelpMDL, "valueHelpMDL");
        this.getView().byId("idEdit").setVisible(false);
        var LC_SubDate = this.dateFormat(new Date());
        this.getView().byId("idjpLcSubDate").setValue(LC_SubDate);
        this.getView().byId("idManLcSubDate").setValue(LC_SubDate);
        this.getView().byId("idManSubLcSubDate").setValue(LC_SubDate);
        // var endDate = this.dateFormat(new Date("Sep 30,2023"));
        this.getView().byId("idManSubStartDate").setMaxDate(new Date());
        this.getView().byId("idjpStartDate").setMaxDate(new Date());
        this.getView().byId("idManStartDate").setMaxDate(new Date());
        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          if (fnGetuser !== "DEFAULT_USER") {
            PerId = fnGetuser.substring(2, 7);
          }
          else {
            PerId = "13043"
          }
        }
        else {
          PerId = "13043";

        }
        var oFilter2 = new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, PerId);
        var mParameters = {};
        var total = {
          results: []
        };
        mParameters.filters = [oFilter2];
        mParameters.success = function (oData, response) {
          sap.ui.core.BusyIndicator.hide();
          this.getView().getModel("historyMDL").setData(oData.results);
        }.bind(this),
          mParameters.error = function (error) {
            sap.m.MessageToast.show(JSON.parse(error.responseText).error.message.value);
          }
        var oBackEndModel = that.getOwnerComponent().getModel("LifeCertData");
        oBackEndModel.read("/HistorySet", mParameters);
        // Global variable for F4 
        this.branch = "N";
        this.zone = "N";
        // var date = new Date();
        // this.getView().getModel("lifeCertificateLocalMDL").setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth(), date.getDate()));
      },

      dateFormat: function (oDate) {
        var formattedDate;
        if ((oDate === "0000-00-00") || (oDate === "    -  -  ") || (oDate === undefined)) {
          formattedDate = "";
        } else {
          var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd/MM/yyyy"
          });
          formattedDate = oFormat.format(oDate);
        }
        return formattedDate;
      },

      fnChangeLifeCertificateType: function () {
        var oLifeCert = this.getView().byId("rbg2").getSelectedIndex();
        if (oLifeCert === 0 || oLifeCert === 1) {
          this.getView().byId("idLcMode").setVisible(true);
          this.getView().byId("idLcModeCombo").setVisible(true);
        } else {
          this.getView().byId("idLcMode").setVisible(false);
          this.getView().byId("idLcModeCombo").setVisible(false);
        }
        this.getView().byId("idPfDetails").setVisible(true);
        this.getView().byId("idJeevan").setVisible(false);
        this.getView().byId("idGuardianDetails").setVisible(false);
        this.getView().byId("idManualSubmission").setVisible(false);
        this.getView().byId("idManualDetails").setVisible(false);
        this.getView().byId("UploadCollection").setVisible(false);
        this.getView().byId("idLcMode").setSelectedKey('');

        this.resetData(); //clearing filled values
      },

      fnChangeLife: function () {

        var oLifeCertType = this.getView().byId("idLcMode").getSelectedKey(),
          oLifeCert = this.getView().byId("rbg2").getSelectedIndex();
        this.getView().byId("idNominee").setSelectedIndex(-1);
        if (oLifeCert == 0 && oLifeCertType === "JEEVAN PRAMAN") {
          this.getView().byId("idJeevan").setVisible(true);
          this.getView().byId("idManualSubmission").setVisible(false);
          this.getView().byId("idManualDetails").setVisible(false);
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("UploadCollection").setVisible(true);
        } else if (oLifeCert == 0 && oLifeCertType === "MANUAL SUBMISSION") {
          this.getView().byId("idJeevan").setVisible(false);
          this.getView().byId("idManualSubmission").setVisible(false);
          this.getView().byId("idManualDetails").setVisible(true);
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("UploadCollection").setVisible(true);
          this.getView().byId("idManualDob").setVisible(false);
          this.getView().byId("idManualNomName").setVisible(false);
          this.getView().byId("idRelationManualPens").setVisible(false);

        } else if (oLifeCert == 1 && oLifeCertType === "JEEVAN PRAMAN") {
          this.getView().byId("idJeevan").setVisible(false);
          this.getView().byId("idManualSubmission").setVisible(true);
          this.getView().byId("idManualDetails").setVisible(false);
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("UploadCollection").setVisible(true);
        } else if (oLifeCert == 1 && oLifeCertType === "MANUAL SUBMISSION") {
          this.getView().byId("idJeevan").setVisible(false);
          this.getView().byId("idManualSubmission").setVisible(false);
          this.getView().byId("idManualDetails").setVisible(true);
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("UploadCollection").setVisible(true);
          this.getView().byId("idManualDob").setVisible(true);
          this.getView().byId("idManualNomName").setVisible(true);
          this.getView().byId("idRelationManualPens").setVisible(true);
        } else {
          this.getView().byId("idJeevan").setVisible(false);
          this.getView().byId("idManualSubmission").setVisible(false);
          this.getView().byId("idManualDetails").setVisible(false);
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("UploadCollection").setVisible(false);
        }

        this.resetData(); //clearing filled values
      },

      fnChangeNominee: function () {
        var oLifeCertType = this.getView().byId("idNominee").getSelectedIndex();
        if (oLifeCertType === 0) {
          this.getView().byId("idGuardianDetails").setVisible(true);
        } else if (oLifeCertType === 1) {
          this.getView().byId("idGuardianDetails").setVisible(false);
          this.getView().byId("idGuardName").setValue("");
          this.getView().byId("idGuarRelation").setValue("");
          this.getView().byId("idGuardAadharNum").setValue("");
          this.getView().byId("idGuardContNum").setValue("");

        }
      },

      onPressCancel: function () {

        this.getView().byId("rbg2").setVisible(false);
        this.getView().byId("idApplication").setVisible(false);
        this.getView().byId("idLcMode").setVisible(false);
        this.getView().byId("idJeevan").setVisible(false);
        this.getView().byId("idManualSubmission").setVisible(false);
        this.getView().byId("idManualDetails").setVisible(false);

        this.getView().byId("idGuardianDetails").setVisible(false);

        this.getView().byId("rbg2").setSelectedIndex(2);
        this.getView().byId("idNominee").setSelectedIndex(2);
        this.getView().byId("idLcMode").setValue("");
        this.getView().byId("idNomName").setValue("");
        this.getView().byId("idNomAAdhar").setValue("");
        this.getView().byId("idRelationPens").setValue("");
        this.getView().byId("idjpStartDate").setValue("");
        this.getView().byId("idjDate").setValue("");
        this.getView().byId("idjpRefNum").setValue("");
        this.getView().byId("idManStartDate").setValue("");
        this.getView().byId("idMaDate").setValue("");
        this.getView().byId("idRelationPens").setValue("");
        this.getView().byId("idGuardName").setValue("");
        this.getView().byId("idGuarRelation").setValue("");
        this.getView().byId("idGuardAadharNum").setValue("");
        this.getView().byId("idGuardContNum").setValue("");
        this.getView().byId("idRemarks").setValue("");
        this.getView().byId("idManSubStartDate").setValue("");
        this.getView().byId("idMaEndDate").setValue("");
        this.getView().byId("idManRefNum").setValue("");
        this.getView().byId("idApply").setVisible(true);
        this.getView().byId("idEdit").setVisible(false);
        this.getView().byId("idPFNo").setEditable(true);
        this.getView().byId("idPfDetails").setVisible(false);
        this.getView().byId("idName").setValue("");
        this.getView().byId("idBranch").setValue("");
        this.getView().byId("idPfDetails").setVisible(false);
        this.getView().byId("idName").setValue("");
        this.getView().byId("idBranch").setValue("");
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.removeAllItems();
        var oModel = this.getView().getModel("ProjectData");
        var oModelData = oModel.getData();
        oModelData.Attachments = [];
        oUploadCollection.setVisible(false);

      },

      resetData: function () {
        this.getView().byId("idManRefNum").setValue("");
        this.getView().byId("idLcMode").setValue("");
        this.getView().byId("idNomName").setValue("");
        this.getView().byId("idNomAAdhar").setValue("");
        this.getView().byId("idRelationPens").setValue("");
        this.getView().byId("idjpStartDate").setValue("");
        //    this.getView().byId("idjDate").setValue("");
        this.getView().byId("idjpRefNum").setValue("");
        this.getView().byId("idManStartDate").setValue("");
        //    this.getView().byId("idMaDate").setValue("");
        this.getView().byId("idRelationPens").setValue("");
        this.getView().byId("idGuardName").setValue("");
        this.getView().byId("idGuarRelation").setValue("");
        this.getView().byId("idGuardAadharNum").setValue("");
        this.getView().byId("idGuardContNum").setValue("");
        this.getView().byId("idRemarks").setValue("");
        this.getView().byId("idManSubStartDate").setValue("");
        //    this.getView().byId("idMaEndDate").setValue("");

      },

      onPressApply: function () {

        debugger;

        var oPfNumber = this.getView().byId("idPFNo").getValue();
        this.oPfNumber = oPfNumber;
        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
          pattern: "yyyyMMddHHmmss"
        });

        this.oRequestId = "LIFE" + oDateTimeInstance.format(new Date()) + oPfNumber;
        var oBackEndModel = this.getOwnerComponent().getModel("LifeCertData");
        oBackEndModel.read("/LifeSet(Pernr='" + oPfNumber + "',RequestedByPernr='" + PerId + "')", {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            if (oData.PensionerLiveStatus === "X") {
              this.getView().byId("RB2-1").setEditable(false);
              this.getView().byId("RB2-2").setEditable(true);
            } else {
              this.getView().byId("RB2-2").setEditable(false);
              this.getView().byId("RB2-1").setEditable(true);
            }
            this.getView().getModel("lifeCertificateLocalMDL").setData(oData);
            this.getView().byId("idBranchCode").setValue(oData.BrCode);
            this.getView().byId("idBranchName").setValue(oData.BrName);
            this.getView().byId("idOfficePFNo").setValue(oData.OffpfNo);
            this.getView().byId("idOfficeName").setValue(oData.OffName);
            this.getView().byId("idName").setValue(oData.Name);
            this.getView().byId("idBranch").setValue(oData.BrName + "(" + oData.BrCode + ")");
            this.getView().byId("idApply").setVisible(false);
            this.getView().byId("idPFNo").setEditable(false);
            this.getView().byId("idApplication").setVisible(true);
            this.getView().byId("idEdit").setVisible(true);
            this.getView().byId("idPfDetails").setVisible(true);
            this.getView().byId("idLifeCertType").setVisible(true);
            this.getView().byId("rbg2").setVisible(true);
            this.getView().byId("idCancel").setVisible(true);
            this.getView().byId("idSubmit").setVisible(true);
          }.bind(this),
          error: function (error, response) {
            sap.ui.core.BusyIndicator.hide();
            this.getView().byId("idLifeCertType").setVisible(false);
            this.getView().byId("rbg2").setVisible(false);
            this.getView().byId("idApply").setVisible(false);
            this.getView().byId("idPFNo").setEditable(false);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idEdit").setVisible(true);
            this.getView().byId("idPfDetails").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            var msg = JSON.parse(error.responseText).error.innererror.errordetails[0].message;
            sap.m.MessageBox.error(
              msg, {
              title: "Information",
              actions: [sap.m.MessageBox.Action.OK],
              onClose: function (oAction) {
                if (oAction === "OK") {
                }
              }
            });
          }.bind(this)

        });

      },


      onPressEdit: function () {

        this.onPressCancel();
      },

      handleFullScreen: function () {
        var sLayout = "MidColumnFullScreen";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", false);
        this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", true);
      },

      handleExitFullScreen: function () {
        var sLayout = "TwoColumnsMidExpanded";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", true);
        this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", false);
      },

      handleClose: function () {
        var sLayout = "OneColumn";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },

      //upload Collection
      onUpload: function (oEvent) {
        var data = this.getView().getModel("AttachModel").getData();
      },

      onChange: function (oEvent) {
        var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        var oUploadCollection = oEvent.getSource();
        var oModel = this.getView().getModel("LifeCertData");
        var array = [];
        array.push(oEvent.getParameters().files[0]);
        oModel.refreshSecurityToken();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: oModel.getSecurityToken()
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);
        var obj = {
          "FileContent": fileContent,
          "FileID": Math.floor(Math.random() * 143143),
        };
        var jmodel = this.getView().getModel("AttachModel").getData();
        jmodel.push(obj);
      },

      onUploadComplete: function (oEvent) {
        var oView = this.getView();
        var oBinding = oView.byId("UploadCollection").getBinding("items");
        var sUploadedFile = oEvent.getParameter("files")[0].fileName;
        if (!sUploadedFile) {
          var aUploadedFile = (oEvent.getParameters().getSource().getProperty("value")).split(/\" "/);
          sUploadedFile = aUploadedFile[0];
        }
        oItem = {
          "AttachID": jQuery.now().toString(),
          "FileName": sUploadedFile
        };
      },

      onFileDeleted: function (oEvent) {
      },

      onBeforeUploadStarts: function (oEvent) {
        var data = this.getView().getModel("AttachModel").getData();
        for (var k = 0; k < data.length; k++) {
          var oCustomerHeaderSlug = new UploadCollectionParameter({
            name: "slug",
            value: oEvent.getParameter("fileName")
          });
          oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
        }
      },

      //Payload Attachment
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
        if (uploadedFileNam.length > 50) {
          var msg = "Files Name length should not be more than 50. Please rename the file and try uploading again";
          MessageBox.error(msg, {
            title: "Information"
          });
          oEvent.getSource().removeItem(a);
          return;
        }
        else {
          for (var a = 0; a < UI_items.length; a++) {
            if (uploadedFileNam == UI_items[a].getFileName()) {
              var msg = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
              MessageBox.error(msg, {
                title: "Information"
              });
              oEvent.getSource().removeItem(a);
              return;
            }
          }
        }
        sap.m.MessageToast.show("File Selected");
        excelContent = [];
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
        //	var files = evt.target.files;
        var files = evt.getParameters().files;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          var reader = new FileReader();
          var Linum = j;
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
            var oModel = that.getView().getModel("ProjectData");
            var oModelData = oModel.getData();
            oModelData.Attachments.push(xfdata);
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

      onAadharValidate_Nominee: function () {
          var aadharno = /^\d{12}$/,
          NomineeAadhar = this.getView().byId("idNomAAdhar").getValue();

        if (aadharno.test(NomineeAadhar)) {
          //do nothing
        } else {
          sap.m.MessageBox.warning("Entered Aadhar No is invalid", {
            title: "Informtion"
          });
          this.getView().byId("idNomAAdhar").setValue('');
        }
      },

      onAadharValidate_Guardian: function () {
        var aadharno = /^\d{12}$/,
          GuardianAadhar = this.getView().byId("idGuardAadharNum").getValue();
        if (aadharno.test(GuardianAadhar)) {
          //do nothing
        } else {
          sap.m.MessageBox.warning("Entered Aadhar No is invalid", {
            title: "Informtion"
          });
          this.getView().byId("idGuardAadharNum").setValue('');
        }
      },

      onValidateContact: function () {
        var contactno = /^\d{10}$/,
          contact = this.getView().byId("idGuardContNum").getValue();

        if (contactno.test(contact)) {
          //do nothing
        } else {
          sap.m.MessageBox.warning("Entered Contact No is invalid", {
            title: "Informtion"
          });
          this.getView().byId("idGuardContNum").setValue('');
        }
      },

      fnFinalSubmit: function () {
        this.nomineeDob = null;
this.nomineeName = "";
this.nomineeRelation = "";

        var oHeadData = {}; var oLifeCertType = this.getView().byId("idLcMode").getSelectedKey(),
          oLifeCert = this.getView().byId("rbg2").getSelectedIndex();
        var oStartDate, oEndDate, oRefNum;
        debugger;
        // if (oLifeCert == 0 && oLifeCertType === "JEEVAN PRAMAN") {
        //   oStartDate = new Date(this.getView().byId("idjpStartDate").getDateValue().getTime() + 86400000);
        //   oEndDate = new Date(this.convDateYear);
        //   oRefNum = this.getView().byId("idjpRefNum").getValue();
        // }
        // else if (oLifeCert == 1 && oLifeCertType === "JEEVAN PRAMAN") {
        //   oStartDate = new Date(this.getView().byId("idManStartDate").getDateValue().getTime() + 86400000);
        //   oEndDate = new Date(this.convDateYear);
        //   oRefNum = this.getView().byId("idManRefNum").getValue();
        //   this.nomineeDob = new Date(this.getView().byId("idDob").getDateValue().getTime() + 86400000);
        //   this.nomineeName = this.getView().byId("idNomName").getValue();
        //   this.nomineeRelation = this.getView().byId("idRelationPens").getValue();
        // }
        // else if (oLifeCert == 0 && oLifeCertType === "MANUAL SUBMISSION") {
        //   oStartDate = new Date(this.getView().byId("idManSubStartDate").getDateValue().getTime() + 86400000);
        //   oEndDate = new Date(this.convDateYear);


        // }
        // else if (oLifeCert == 1 && oLifeCertType === "MANUAL SUBMISSION") {
        //   oStartDate = new Date(this.getView().byId("idManSubStartDate").getDateValue().getTime() + 86400000);
        //   oEndDate = new Date(this.convDateYear);
        //   this.nomineeDob = new Date(this.getView().byId("idManualDob").getDateValue().getTime() + 86400000);
        //   this.nomineeName = this.getView().byId("idManualNomName").getValue();
        //   this.nomineeRelation = this.getView().byId("idRelationManualPens").getValue();;
        // }
        if (oLifeCert == 0 && oLifeCertType === "JEEVAN PRAMAN") {

    var oJPStartDate = this.getView().byId("idjpStartDate").getDateValue();

    if (!oJPStartDate) {
        sap.m.MessageBox.warning("Please select Start Date");
        return;
    }

    oStartDate = new Date(oJPStartDate.getTime() + 86400000);
    oEndDate = new Date(this.convDateYear);
    oRefNum = this.getView().byId("idjpRefNum").getValue();
}

else if (oLifeCert == 1 && oLifeCertType === "JEEVAN PRAMAN") {

    var oManStartDate = this.getView().byId("idManStartDate").getDateValue();
    var oDob = this.getView().byId("idDob").getDateValue();

    if (!oManStartDate) {
        sap.m.MessageBox.warning("Please select Start Date");
        return;
    }

    if (!oDob) {
        sap.m.MessageBox.warning("Please select Nominee DOB");
        return;
    }

    oStartDate = new Date(oManStartDate.getTime() + 86400000);
    oEndDate = new Date(this.convDateYear);
    oRefNum = this.getView().byId("idManRefNum").getValue();

    this.nomineeDob = new Date(oDob.getTime() + 86400000);
    this.nomineeName = this.getView().byId("idNomName").getValue();
    this.nomineeRelation = this.getView().byId("idRelationPens").getValue();
}

else if (oLifeCert == 0 && oLifeCertType === "MANUAL SUBMISSION") {

    var oManualStartDate = this.getView().byId("idManSubStartDate").getDateValue();

    if (!oManualStartDate) {
        sap.m.MessageBox.warning("Please select Start Date");
        return;
    }

    oStartDate = new Date(oManualStartDate.getTime() + 86400000);
    oEndDate = new Date(this.convDateYear);
}

else if (oLifeCert == 1 && oLifeCertType === "MANUAL SUBMISSION") {

    var oManualSubStartDate = this.getView().byId("idManSubStartDate").getDateValue();
    var oManualDob = this.getView().byId("idManualDob").getDateValue();

    if (!oManualSubStartDate) {
        sap.m.MessageBox.warning("Please select Start Date");
        return;
    }

    if (!oManualDob) {
        sap.m.MessageBox.warning("Please select Nominee DOB");
        return;
    }

    oStartDate = new Date(oManualSubStartDate.getTime() + 86400000);
    oEndDate = new Date(this.convDateYear);

    this.nomineeDob = new Date(oManualDob.getTime() + 86400000);
    this.nomineeName = this.getView().byId("idManualNomName").getValue();
    this.nomineeRelation = this.getView().byId("idRelationManualPens").getValue();
}
        var subType, SubText;
        if (oLifeCert == 0) {
          subType = "0001";
          SubText = "Life certificate for pensioner";
        }
        else if (oLifeCert == 1) {
          subType = "0002";
          SubText = "Life Certificate for Family";
        }
        var oNominee = this.getView().byId("idNominee").getSelectedIndex();
        var oNomineeValue;
        if (oNominee === 0) {
          oNomineeValue = "YES";
        } else if (oNominee === 1) {
          oNomineeValue = "NO"
        } else {
          oNomineeValue = ""
        }
        oHeadData.RequestId = this.oRequestId;
        oHeadData.Pernr = this.oPfNumber;
        oHeadData.SUBTY = subType;
        oHeadData.STEXT = SubText;
        oHeadData.RequestedByPernr = PerId;
        oHeadData.SubDate = new Date();
        oHeadData.FromDate = oStartDate;
        oHeadData.ToDate = oEndDate;
        oHeadData.SubMode = this.getView().byId("idLcMode").getSelectedKey();
        oHeadData.ReferenceNo = oRefNum;
        oHeadData.BrCode = this.getView().getModel("lifeCertificateLocalMDL").getData().BrCode;
        oHeadData.BrName = this.getView().getModel("lifeCertificateLocalMDL").getData().BrName;
        oHeadData.OffpfNo = this.getView().getModel("lifeCertificateLocalMDL").getData().OffpfNo;
        oHeadData.OffName = this.getView().getModel("lifeCertificateLocalMDL").getData().OffName;
        oHeadData.PensionerLiveStatus = this.getView().getModel("lifeCertificateLocalMDL").getData().PensionerLiveStatus;
        oHeadData.Name = this.getView().getModel("lifeCertificateLocalMDL").getData().Name;
        oHeadData.OffRemarks = this.getView().byId("idRemarks").getValue();
        oHeadData.NomDOB = this.nomineeDob;
        oHeadData.NomName = this.nomineeName;
        oHeadData.NomAdhaarno = this.getView().byId("idNomAAdhar").getValue();
        oHeadData.PensionRelt = this.nomineeRelation;
        oHeadData.IsMinor = oNomineeValue;
        oHeadData.GurRel = this.getView().byId("idGuarRelation").getValue();
        oHeadData.GurName = this.getView().byId("idGuardName").getValue();
        oHeadData.GurAadhar = this.getView().byId("idGuardAadharNum").getValue();
        oHeadData.GurContact = this.getView().byId("idGuardContNum").getValue();
        var oLifeCertType = this.getView().byId("idLcMode").getSelectedKey(),
          oLifeCert = this.getView().byId("rbg2").getSelectedIndex();
        if (oHeadData.FromDate > oHeadData.ToDate) {
          sap.m.MessageBox.warning("End date can not be before Start Date.", {
            title: "Informtion"
          });
          return;
        }
        if (oLifeCert == 0 && oLifeCertType === "JEEVAN PRAMAN") {
          if (!(oHeadData.FromDate && oHeadData.ToDate && oHeadData.SubDate && oHeadData.ReferenceNo)) {
            sap.m.MessageBox.warning("Please enter mandatory fields to continue", {
              title: "Informtion"
            });
            return;
          }
        } else if (oLifeCert == 0 && oLifeCertType === "MANUAL SUBMISSION") {
          if (!(oHeadData.BrCode && oHeadData.BrName && oHeadData.OffpfNo && oHeadData.OffName)) {
            sap.m.MessageBox.warning("Please enter mandatory fields to continue", {
              title: "Informtion"
            });
            return;
          }
        } else if (oLifeCert == 1 && oLifeCertType === "JEEVAN PRAMAN") {
          if (!(oHeadData.FromDate && oHeadData.ToDate && oHeadData.SubDate && oHeadData.NomName
            && oHeadData.PensionRelt && oHeadData.IsMinor && oHeadData.NomDOB)) {
            sap.m.MessageBox.warning("Please enter mandatory fields to continue", {
              title: "Informtion"
            });
            return;
          }

          // var oLifeCertType = this.getView().byId("idNominee").getSelectedIndex();
          // if (oLifeCertType == 0) {
          //     if (!(oHeadData.GurRel && oHeadData.GurName && oHeadData.GurAadhar && oHeadData.GurContact)) {
          //         sap.m.MessageBox.warning("If Nominee is Minor, Please enter mandatory fields to continue", {
          //             title: "Informtion"
          //         });
          //         return;
          //     }
          // }

        } else if (oLifeCert == 1 && oLifeCertType === "MANUAL SUBMISSION") {
          if (!(oHeadData.FromDate && oHeadData.ToDate && oHeadData.BrCode && oHeadData.BrName && oHeadData.OffpfNo && oHeadData.OffName && oHeadData.NomDOB)) {
            sap.m.MessageBox.warning("Please enter mandatory fields to continue", {
              title: "Informtion"
            });
            return;
          }
        }

        //Attachments
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        //Remove deleted Attachments
        var UI_items = oUploadCollection.getItems();
        var oModelData = this.getView().getModel("ProjectData").getData();
        if (oModelData.Attachments.length > 0) {
          for (var i = 0; i < oModelData.Attachments.length; i++) {
            var attachFound = false;
            var oModelData_fileName = oModelData.Attachments[i].Fname;
            for (var j = 0; j < UI_items.length; j++) {
              if (oModelData.Attachments[i].Fname == UI_items[j].getFileName()) {
                attachFound = true;
              }
            }
            if (attachFound == false) {
              oModelData.Attachments.splice(i, 1);
            }
          }
        }

        //final attachment list - to be pushed with payload
        var oModel = this.getView().getModel("ProjectData");
        var oModelData = oModel.getData();
        var aFinalAttachArray = [];
        for (var k = 0; k < oModelData.Attachments.length; k++) {
          var oDatTime1 = new Date();
          var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "HH:mm:ss",
          });
          var oTime = oFormatTime.format(oDatTime1);
          var aAttachObj = {
            Pernr: this.oPfNumber,
            RequestId: this.oRequestId,
            CreateDate: oDatTime1,
            CreateTime: oTime.toString(),
            FileName: oModelData.Attachments[k].Fname,
            Value: oModelData.Attachments[k].Fdata,
            MimeType: oModelData.Attachments[k].Ftype
          };
          aFinalAttachArray.push(aAttachObj);
        }
        oHeadData.AttachmentSet = aFinalAttachArray;
        var oBackEndModel = this.getOwnerComponent().getModel("LifeCertData");
        sap.ui.core.BusyIndicator.show(0);
        debugger;
        oBackEndModel.create(
          "/LifeSet", oHeadData, {
          success: jQuery.proxy(this._fcreateSuccess, this),
          error: jQuery.proxy(this._fBackEndInvocationError, this)
        });


      },


      //Submit Success
      _fcreateSuccess: function (oData, response) {
        sap.ui.core.BusyIndicator.hide();
        // if (response.statusCode == "201") {
        sap.m.MessageBox.success("Life Certificate " + this.oRequestId + " submitted and has been sent for approval", {
          title: "Success",
          actions: [MessageBox.Action.OK],
          emphasizedAction: sap.m.MessageBox.Action.OK,
          onClose: function (oAction) {
            if (oAction === "OK") {
              that.onPressCancel();
            }
          }

        });
        // }
        //  else {
        // sap.m.MessageBox.error("Error Occured at backend", {
        //     title: "Error",
        // });
        // }
      },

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



      // onSearch function for F4
      onSearch: function (oEvent) {
        // var sValue = oEvent.getParameter("value");
        var sValue = oEvent.mParameters.query;
        this.CompanyCode = sValue;
        if (this.CompanyCode === "") {
          this.CompanyCode = "*";
        }
        var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZCDS_C_HR_PERNR_F4' + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      },

      handleValueHelpSelected: function (oEvent) {
        var oSelectedItem = oEvent.getParameter("selectedItem");
        this.EmpInput.setValue(oSelectedItem.getBindingContext().getObject().PERNR);
      },


      onConfirm: function (oEvent) {
        debugger;
        this.getView().byId("idPFNo").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
        this._oValueHelpDialog.destroy();
      },

      // f4 cancel functionality
      fnCancel: function () {
        this._oValueHelpDialog.destroy();
        this.CompanyCode = "*";
        this.branch = "N";
        this.zone = "N";
      },

      // initiating the F4
      onValueHelpWithSuggestionsRequested: function (oEvent) {

        this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
        this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag",
          "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions",
          this
        );
        this.getView().addDependent(this._oValueHelpDialog);
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialog.open();
        this.CompanyCode = this.getView().byId("idPFNo").getValue();
        sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
        if (this.CompanyCode === "") {
          this.CompanyCode = "*";
        }
        var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZCDS_C_HR_PERNR_F4' + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });

      },

      // brach Check box in F4
      fnSelectCheckBox: function () {

        var oSelected = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
        if (oSelected === true) {
          this.branch = "Y";
        } else {
          this.branch = "N"
        }

        var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZCDS_C_HR_PERNR_F4' + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });
      },
      
      // zone Check Box in F4
      fnSelectCheckBoxzone: function () {
        var oSelected = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
        if (oSelected === true) {
          this.zone = "Y";
        } else {
          this.zone = "N"
        }

        var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZCDS_C_HR_PERNR_F4' + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });
      },

      fnDate: function (t) {
        debugger;
        var oDateFormat = sap.ui.core.format.DateFormat.getDateInstance({
          pattern: "DD-MM-YYYY"
        });
        var e, r = oDateFormat.oFormatOptions.pattern,
          a = t;
        if (t !== "") {
          switch (r || (r = "MM/dd/YYYY"),
          r = r.toUpperCase()) {
            case "DD.MM.YYYY":
              e = /(\d{2})\.(\d{2})\.(\d{4})/;
              a = t.replace(e, "$3-$2-$1");
              break;
            case "MM.DD.YYYY":
              e = /(\d{2})\.(\d{2})\.(\d{4})/;
              a = t.replace(e, "$3-$1-$2");
              break;
            case "YYYY.MM.DD":
              e = /(\d{4})\.(\d{2})\.(\d{2})/;
              a = t.replace(e, "$1-$2-$3");
              break;
            case "DD-MM-YYYY":
              e = /(\d{2})\-(\d{2})\-(\d{4})/;
              a = t.replace(e, "$3-$2-$1");
              break;
            case "MM/DD/YYYY":
              e = /(\d{2})\/(\d{2})\/(\d{4})/;
              a = t.replace(e, "$3-$1-$2");
              break;
            case "YYYY/MM/DD":
              e = /(\d{4})\/(\d{2})\/(\d{2})/;
              a = t.replace(e, "$1-$2-$3");
          }
          return new Date(a);
        }
      },

      fnChangeStartDate: function (oEvent) {
        debugger;
        var start = this.fnDate(oEvent.getSource().getValue());
        if (start === "") {
          this.getView().byId("idjDate").setValue("");
          this.getView().byId("idMaDate").setValue("");
          this.getView().byId("idMaEndDate").setValue("calEndDate");
        }
        if (start.getMonth() + 1 >= 11) {
          var calYear = start.getFullYear() + 1;
          var calDate = "31/10"
          this.calEndDate = calDate + "/" + calYear;
          this.convDateYear = calYear + "-" + "10" + "-" + "31";
          this.getView().byId("idjDate").setValue(this.calEndDate);
          this.getView().byId("idMaDate").setValue(this.calEndDate);
          this.getView().byId("idMaEndDate").setValue(this.calEndDate);

        } else if (start.getMonth() + 1 < 11) {
          var calYear = start.getFullYear();
          var calDate = "31/10"
          this.calEndDate = calDate + "/" + calYear;
          this.convDateYear = calYear + "-" + "10" + "-" + "31";
          this.getView().byId("idjDate").setValue(this.calEndDate);
          this.getView().byId("idMaDate").setValue(this.calEndDate);
          this.getView().byId("idMaEndDate").setValue(this.calEndDate);
        }
        var end = this.fnDate(this.calEndDate);
        var oneDay = 24 * 60 * 60 * 1000;
        var firstDate = start;
        var secondDate = end;
        var diffDays = Math.round(Math.abs((firstDate.getTime() - secondDate.getTime()) / (oneDay)));
        if (diffDays > 365) {
          sap.m.MessageBox.error("Difference in between Start Date and End Date should not be more than one year")
          this.getView().byId("idSubmit").setEnabled(false);
        } else {
          this.getView().byId("idSubmit").setEnabled(true);
        }
      },

      fnChangeDob: function (oEvent) {
        debugger;
        var oPfNumber = this.getView().byId("idPFNo").getValue();
        this.oPfNumber = oPfNumber;
        var dob = oEvent.getSource().getValue();
        var oBackEndModel = this.getOwnerComponent().getModel("LifeCertData");
        oBackEndModel.read("/NomineeSet(Pernr='" + oPfNumber + "',DOB='" + dob + "')", {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            if (oData.NomName !== undefined || oData.PensionRelt !== undefined) {
              this.getView().byId("idNomName").setValue(oData.NomName);
              this.getView().byId("idRelationPens").setValue(oData.PensionRelt);
              this.getView().byId("idManualNomName").setValue(oData.NomName);
              this.getView().byId("idRelationManualPens").setValue(oData.PensionRelt);
            }

          }.bind(this),
          error: function (error, response) {
            sap.ui.core.BusyIndicator.hide();
            this.getView().byId("idNomName").setValue("");
            this.getView().byId("idRelationPens").setValue("");
            // this.getView().byId("idLifeCertType").setVisible(false);
            // this.getView().byId("rbg2").setVisible(false);
            // this.getView().byId("idApply").setVisible(false); 
            // this.getView().byId("idPFNo").setEditable(false);
            // this.getView().byId("idApplication").setVisible(false);
            // this.getView().byId("idEdit").setVisible(true);
            // this.getView().byId("idPfDetails").setVisible(false);
            // this.getView().byId("idCancel").setVisible(false); 
            // this.getView().byId("idSubmit").setVisible(false); 
            var msg = JSON.parse(error.responseText).error.innererror.errordetails[0].message;
            sap.m.MessageBox.error(
              msg, {
              title: "Information",
              actions: [sap.m.MessageBox.Action.OK],
              onClose: function (oAction) {
                if (oAction === "OK") {
                }
              }
            });


          }.bind(this)

        });

      }

    });
  });
