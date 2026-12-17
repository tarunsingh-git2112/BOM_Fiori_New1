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
  "zterminalreq/model/formatter"
],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, JSONModel, MessageBox, Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator, formatter) {
    "use strict";
    var DPLocalMDL, that, excelContent = [];
    return Controller.extend("zterminalreq.controller.deceasedPension", {
      onInit: function () {
        this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        that = this;

        var AttachmentModel = new JSONModel([]);
        this.getView().setModel(AttachmentModel, "AttachmentModel");
        this.getOwnerComponent().getRouter().getRoute("familyPension").attachPatternMatched(this._onObjectMatched, this);

        DPLocalMDL = new JSONModel();
        this.getView().setModel(DPLocalMDL, "DPLocalMDL");
        DPLocalMDL.setDefaultBindingMode("TwoWay");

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
      _onObjectMatched: function () {
        this.refreshData();

      },

      onValueHelpWithSuggestionsRequestedBranch: function (oEvent) {

        this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
        this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag",
          "zterminalreq.Fragment.BranchValueHelp",
          this
        );
        this.getView().addDependent(this._oValueHelpDialogBranch);
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialogBranch.open();
      },



      onValueHelpWithSuggestionsRequested: function (oEvent) {
        this.oValueHelpModel = this.getOwnerComponent().getModel(
          "ValueHelpData"
        );
        this._oValueHelpDialog = sap.ui.xmlfragment(
          "EmpFrag",
          "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions",
          this
        );
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialog.open();
        this.CompanyCode = oEvent.getSource().getValue();
        sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(
          this.CompanyCode
        );
        if (this.CompanyCode === "") {
          this.CompanyCode = "*";
        }
        var uri =
          "(p_pernr='" +
          this.CompanyCode +
          "',p_branch='" +
          this.branch +
          "',p_ZZONE='" +
          this.zone +
          "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: "/ZCDS_C_HR_PERNR_F4" + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      },
      fnSelectCheckBox: function () {
        var oSelected = sap.ui.core.Fragment.byId(
          "EmpFrag",
          "idBranchchk"
        ).getSelected();
        if (oSelected === true) {
          this.branch = "Y";
        } else {
          this.branch = "N";
        }

        var uri =
          "(p_pernr='" +
          this.CompanyCode +
          "',p_branch='" +
          this.branch +
          "',p_ZZONE='" +
          this.zone +
          "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: "/ZCDS_C_HR_PERNR_F4" + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      },

      fnSelectCheckBoxzone: function () {
        var oSelected = sap.ui.core.Fragment.byId(
          "EmpFrag",
          "idZonechk"
        ).getSelected();
        if (oSelected === true) {
          this.zone = "Y";
        } else {
          this.zone = "N";
        }

        var uri =
          "(p_pernr='" +
          this.CompanyCode +
          "',p_branch='" +
          this.branch +
          "',p_ZZONE='" +
          this.zone +
          "')/Set";
        this._oValueHelpDialog.setModel(this.oValueHelpModel);
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: "/ZCDS_C_HR_PERNR_F4" + uri,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      },
      handleValueHelpSelected: function (oEvent) {
        var oSelectedItem = oEvent.getParameter("selectedItem");
        this.EmpInput.setValue(
          oSelectedItem.getBindingContext().getObject().PERNR
        );
      },

      onConfirm: function (oEvent) {

        this.getView().byId("idPFNo")
          .setValue(
            oEvent.getSource().getBindingContext().getProperty("PERNR")
          );
        this._oValueHelpDialog.destroy();
      },

      onConfirmBranch: function (oEvent) {
        this.getView().byId("idAppBranchNo").setValue(oEvent.getSource().getBindingContext().getProperty("Zbbranch"));
        //  this.getView().byId("idAppBranchName").setValue(oEvent.getSource().getBindingContext().getProperty("ZbranchText"));
        this._oValueHelpDialogBranch.destroy();
      },
      fnCancel: function () {
        this._oValueHelpDialog.destroy();
        this.CompanyCode = "*";
        this.branch = "N";
        this.zone = "N";
      },

      onChangePernr: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
          oEvent.getSource().setValueState("Error");
          var sMessage = this.oResourceBundle.getText("validNumberError");
          sap.m.MessageBox.error(
            sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : ""
          });
        } else {
          oEvent.getSource().setValueState("None");
        }
      },
      onPressApply: function () {

        var pernr = this.getView().byId("idPFNo").getValue();
        this.getView().getModel("DPoData").read("/DeceasedSet(RequestId='',Pernr='" + pernr + "')", {
          urlParameters: {
            "$expand": "Attachment"
          },
          success: function (oData, response) {
            this.getView().byId("idEnterPF").setVisible(false);
            this.getView().byId("idApplication").setVisible(true);
            this.getView().byId("idcheck").setVisible(true);
            var AttachModel = new sap.ui.model.json.JSONModel(oData.Attachment.results);
            that.getView().byId("UploadCollection").setModel(AttachModel);
            this.getView().byId("UploadCollection").setVisible(true);
            this.getView().byId("idSubmit").setVisible(true);
            this.getView().byId("idCancel").setVisible(true);
            this.getView().getModel("DPLocalMDL").setData(oData);
            if (Number(oData.ApplicantAdhaarNo).toString() !== "0") {
              this.getView().byId("idAppadh").setValue(Number(oData.ApplicantAdhaarNo).toString());
            } else {
              this.getView().byId("idAppadh").setValue("");
            }

            this.getView().byId("idDecName").setValue(oData.PensionerName);
            this.getView().byId("idcadre").setValue(oData.PensionerCadre);
            this.getView().byId("idPensionAccount").setValue(oData.PensionBranch);
            this.getView().byId("idpenamt").setValue(oData.PensionAmount);

            var oFilter = [];
            var filter = new sap.ui.model.Filter(
              "Pernr",
              sap.ui.model.FilterOperator.EQ,
              oData.Pernr
            );
            oFilter.push(filter);
            this.getView()
              .getModel("DPoData")
              .read("/DeceasedSet", {
                filters: oFilter,
                success: function (oData, response) {
                  var oClaimHistoryModel = new sap.ui.model.json.JSONModel(
                    oData.results
                  );
                  this.getView().setModel(oClaimHistoryModel, "oClaimHistoryModel");
                }.bind(this),
                error: function (oError, response) { },
              });
          }.bind(this),
          error: function (oError, response) {
            this.getView().byId("idApply").setEnabled(true);
            var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
              .length;
            var sMessage = JSON.parse(oError.responseText).error.message
              .value;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
          }.bind(this),
        });
      },



      onAfterRendering: function () {
        this.getView().byId("idappdob").setMaxDate(new Date());
        this.image = this.getView().byId("image");
        this.custattacharray = [];
        this.oResourceBundle = this.getOwnerComponent()
          .getModel("i18n")
          .getResourceBundle();

        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          this.requestedBy = fnGetuser.substring(2, 7);
        } else {
          //  this.requestedBy = "33343";
        }

        this.branch = "N";
        this.zone = "N";

        this.getView().byId("idFull").setVisible(true);

        this.getView().byId("idExitFull").setVisible(false);
        this.getView().byId("idApplication").setVisible(false);
        this.getView().byId("UploadCollection").setVisible(false);
        this.getView().byId("idApplication").setVisible(false);
        this.getView().byId("idcheck").setVisible(false);
        this.getView().byId("idSubmit").setVisible(false);

        this.getView().byId("idCancel").setVisible(false);

        this.getView().byId("idAppemployeebank").setVisible(false);
        this.getView().byId("idPFAccount").setVisible(false);
        this.getView().byId("idGuaName").setVisible(false);

        this.getView().byId("idGuAddr").setVisible(false);
        this.getView().byId("idGuaAddr2").setVisible(false);
        this.getView().byId("idGuaDis").setVisible(false);
        this.getView().byId("idGuastate").setVisible(false);
        this.getView().byId("idGuaPin").setVisible(false);
        this.getView().byId("idGuarel").setVisible(false);
        this.getView().byId("idsourcepension").setVisible(false);
        this.getView().byId("idpenamt").setVisible(false);

        this.getView()
          .getModel("DPoData")
          .read("/ZhrSrchBranchSet", {
            success: function (oData) {
              var oBranchModel = new sap.ui.model.json.JSONModel(oData.results);
              that.getView().setModel(oBranchModel, "oBranchModel");
            },
            error: function (oError) { },
          });


        var AttachmentModel = new sap.ui.model.json.JSONModel([]);

        var AttachModel = new sap.ui.model.json.JSONModel({
          DocumentTypes: [
            {
              DocumentType: "Photograph of applicant",
              EnableDelete: false,
            },
            {
              DocumentType: "Death Certificate of the employee",
              EnableDelete: false,
            },
            {
              DocumentType: "Applicant's age certificate",
              EnableDelete: false,
            },
            {
              DocumentType: "Affidavit",
              EnableDelete: false,
            },
            {
              DocumentType: "Others",
              EnableDelete: false,
            },
          ],
        });
        this.getView().setModel(AttachModel, "AttachModel");
      },



      onSubmit: function () {
        this.Type = "S";
        if (
          this.validateData()
          &&
          this.validateAttachments()
        ) {

          this.onCreateRequest();

        }

      },

      validateData: function () {
        var pernr = this.getView().byId("idPFNo").getValue();
        if (pernr) {
          if (isNaN(pernr)) {
            var sMessage = this.oResourceBundle.getText("ValidPernrError");
            var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            this.getView().byId("idPFNo").setValueState("Error");
            return false;
          } else {
            var flag = false;
            [
              "iddateofdeath", "idAppName", "idApprel", "idMartialStatus", "idAppAddr", "idAppDis", "idAppState", "idAppPin",
              "idAppMobile", "idAppemployee", "ididenticationmark", "idappdob", "idminor", "idchallenged", "idAppBranchNo", "idpenaccNo", "idsource"].every(function (item) {
                if (
                  that.getView().byId(item).getValue() == null ||
                  that.getView().byId(item).getValue() == ""
                ) {
                  that.getView().byId(item).setValueState("Error");
                  var sMessage = that.oResourceBundle.getText("validateError");
                  var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                    .length;
                  sap.m.MessageBox.error(sMessage, {
                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                  });
                  flag = true;
                  return false;
                } else {
                  return true;
                }
              });
            if (flag === false) {
              if (that.getView().byId("idcheck").getSelected() === false) {
                that.getView().byId("idcheck").setValueState("Error");
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(
                  "Please Check the box", {
                  styleClass: bCompact ? "sapUiSizeCompact" : ""
                }
                );
                return false;
              }
            }


            return true;


          }
        }
      },




      onChangeInput: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },

      onChangedate: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
        var calculateage = this.getView().getModel("DPLocalMDL").getProperty("/ApplicantDateOfBirth");
        var date = new Date();
        var age = date.getUTCFullYear() - calculateage.getUTCFullYear();
        // oEvent.getSource().setValue(calculateage);
        this.getView().getModel("DPLocalMDL").setProperty("/ApplicantAge", age.toString());

      },




      onChangeInputNumber: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (value) {
          if (isNaN(value)) {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("validNumberError");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          } else {
            oEvent.getSource().setValueState("None");
          }
        }
      },

      onchangepan: function (oEvent) {
        var regex = /^[0-9a-zA-Z]+$/;
        var span = oEvent.getSource().getValue();
        if (span) {
          if (regex.test(span)) {

            oEvent.getSource().setValueState("None");
          } else {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("Enter a valid Alpha-Numeric Text");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });

          }
        }

      },



      onchangename: function (oEvent) {
        var regex = /^[ A-Za-z]+$/;
        var span = oEvent.getSource().getValue();
        if (span) {
          if (regex.test(span)) {
            oEvent.getSource().setValue(span);
            oEvent.getSource().setValueState("None");
          } else {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("Enter a valid Text");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });

          }
        }

      },

      onChangeBox: function (oEvent) {
        if (oEvent.getSource().getSelected() === true) {
          that.getView().byId("idcheck").setValueState("None");
        } else {
          that.getView().byId("idcheck").setValueState("Error");
        }


      },

      onchangeemployee: function (oEvent) {
        var key = oEvent.getSource().getSelectedKey();
        if (key === "Yes") {
          this.getView().byId("idAppemployeebank").setVisible(true);

        } else {
          this.getView().byId("idAppemployeebank").setVisible(false);
        }
      },
      onchangebank: function (oEvent) {
        var key = oEvent.getSource().getSelectedKey();
        if (key === "Yes") {
          this.getView().byId("idPFAccount").setVisible(true);
        } else {
          this.getView().byId("idPFAccount").setVisible(false);
        }
      },
      onchangechallenged: function (oEvent) {
        var value1 = this.getView().byId("idchallenged").getSelectedKey();
        var value2 = this.getView().byId("idminor").getSelectedKey();
        if (value2 === "Yes" ||
        value1 === "Yes") {
          this.getView().byId("idGuaName").setVisible(true);
          this.getView().byId("idGuAddr").setVisible(true);
          this.getView().byId("idGuaAddr2").setVisible(true);
          this.getView().byId("idGuaDis").setVisible(true);
          this.getView().byId("idGuastate").setVisible(true);
          this.getView().byId("idGuaPin").setVisible(true);
          this.getView().byId("idGuarel").setVisible(true);
        } else {
          this.getView().byId("idGuaName").setVisible(false);
          this.getView().byId("idGuAddr").setVisible(false);
          this.getView().byId("idGuaAddr2").setVisible(false);
          this.getView().byId("idGuaDis").setVisible(false);
          this.getView().byId("idGuastate").setVisible(false);
          this.getView().byId("idGuaPin").setVisible(false);
          this.getView().byId("idGuarel").setVisible(false);

        }
      },

      // onchangechallenged: function (oEvent) {
      //   var key = oEvent.getSource().getSelectedKey();
      //   if (key === "Yes") {
      //     this.getView().byId("idGuaName").setVisible(true);
      //     this.getView().byId("idGuAddr").setVisible(true);
      //     this.getView().byId("idGuaAddr2").setVisible(true);
      //     this.getView().byId("idGuaDis").setVisible(true);
      //     this.getView().byId("idGuastate").setVisible(true);
      //     this.getView().byId("idGuaPin").setVisible(true);
      //     this.getView().byId("idGuarel").setVisible(true);
      //   } else {
      //     this.getView().byId("idGuaName").setVisible(false);
      //     this.getView().byId("idGuAddr").setVisible(false);
      //     this.getView().byId("idGuaAddr2").setVisible(false);
      //     this.getView().byId("idGuaDis").setVisible(false);
      //     this.getView().byId("idGuastate").setVisible(false);
      //     this.getView().byId("idGuaPin").setVisible(false);
      //     this.getView().byId("idGuarel").setVisible(false);

      //   }
      // },
      onchangesource: function (oEvent) {
        var key = oEvent.getSource().getSelectedKey();
        if (key === "Yes") {
          this.getView().byId("idsourcepension").setVisible(true);
          this.getView().byId("idpenamt").setVisible(true);
        } else {
          this.getView().byId("idsourcepension").setVisible(false);
          this.getView().byId("idpenamt").setVisible(false);
        }
      },
      validateAttachments: function () {
        var data = this.getView().getModel("AttachModel").getData();
        var flag = false;
        for (var i in data.DocumentTypes) {
          if  (data.DocumentTypes[i].DocumentType !== "Others") {
            if (!data.DocumentTypes[i].FileName) {
              flag = true;
              var sMessage =
                "Please attach the " +
                data.DocumentTypes[i].DocumentType;
              var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                .length;
              sap.m.MessageBox.error(sMessage, {
                styleClass: bCompact ? "sapUiSizeCompact" : "",
              });
              break;
            }
          }
        }
        if (flag === false) {
          return true;
        }
      },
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
      onCreateRequest: function () {
        this.getView()
          .getModel("DPLocalMDL")
          .setProperty("/RequestType", this.Type);
        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance(
          {
            pattern: "yyyyMMddHHmmss",
          }
        );
        var pernr = this.getView().byId("idPFNo").getValue();

        if (!this.RequestId) {
          this.RequestId = "DP" + oDateTimeInstance.format(new Date()) + pernr;
        }
        var SubModel = this.getView().getModel("DPLocalMDL");
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);

        jModel.oData.PensionerName = this.getView()
          .byId("idDecName")
          .getValue();
        jModel.oData.PensionerCadre = this.getView()
          .byId("idcadre")
          .getValue();
        jModel.oData.PensionBranch = this.getView()
          .byId("idPensionAccount")
          .getValue();


        //Attachments
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        //Remove deleted Attachments
        var UI_items = oUploadCollection.getItems();
        //final attachment list - to be pushed with payload
        var oModel = this.getView().getModel("AttachmentModel");
        var oModelData = oModel.getData();
        var aFinalAttachArray = [];
        for (var k in oModelData) {
          var oDatTime1 = new Date();
          var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd.MM.yyyy",
          });
          var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "HH:mm:ss",
          });
          var oDate = oFormatDate.format(oDatTime1);
          var oTime = oFormatTime.format(oDatTime1);
          var aAttachObj = {
            Pernr: pernr,
            RequestId: this.RequestId,
            FileName: oModelData[k].Fname,
            Value: oModelData[k].Fdata,
            MimeType: oModelData[k].MimeType,
          };
          aFinalAttachArray.push(aAttachObj);
        }

        jModel.oData.Attachment = aFinalAttachArray;
        jModel.oData.RequestId = this.RequestId;
        // jModel.oData.RequestedByPernr = this.requestedBy;
        jModel.oData.ApplicantDateOfBirth = this.dateForSap(this.getView().byId("idappdob").getDateValue());
        jModel.oData.PensionerDateOfDeath = new Date(jModel.oData.PensionerDateOfDeath);
        var busy = new sap.m.BusyDialog();
        busy.open();
        this.getView().getModel("DPoData").setUseBatch(false);
        this.getView()
          .getModel("DPoData")
          .create("/DeceasedSet", jModel.oData, {
            success: function (oData, response) {
              busy.close();
              var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
                .length;
              if (this.Type === "S") {
                sap.m.MessageBox.success(
                  "Request " +
                  this.RequestId +
                  " has been successfully submitted",
                  {
                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                  }
                );
                var oFilter = [];
                var filter = new sap.ui.model.Filter(
                  "Pernr",
                  sap.ui.model.FilterOperator.EQ,
                  oData.Pernr
                );
                oFilter.push(filter);
                this.getView()
                  .getModel("DPoData")
                  .read("/DeceasedSet", {
                    filters: oFilter,
                    success: function (oData, response) {
                      var oClaimHistoryModel = new sap.ui.model.json.JSONModel(
                        oData.results
                      );
                      this.getView().setModel(
                        oClaimHistoryModel,
                        "oClaimHistoryModel"
                      );
                    }.bind(this),
                    error: function (oError, response) { },
                  });
                this.refreshData();
                this.getView().byId("idApply").setEnabled(true);
              } else if (this.Type === "D") {
                sap.m.MessageBox.success(
                  "The information you have entered has been saved successfully",
                  {
                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                  }
                );
              }
            }.bind(this),
            error: function (oError, response) {
              busy.close();
              if (
                JSON.parse(oError.responseText).error.innererror.errordetails
                  .length > 0
              ) {
                sMsg = JSON.parse(oError.responseText).error.innererror
                  .errordetails[0].message;
              } else {
                var sMsg = $(oError.responseText)
                  .find("message")
                  .first()
                  .text();
              }
              sap.m.MessageBox.error(sMsg);
            }.bind(this),
          });

      },


      onPressCancel: function () {
        this.refreshData();
      },

      refreshData: function () {
        if (this.getView().getModel("DPLocalMDL")) {
          this.getView().getModel("DPLocalMDL").setData();
        }
        this.getView().byId("iddateofdeath").setValue("");
        this.getView().byId("idAppName").setValue("");
        this.getView().byId("idApprel").setValue("");
        this.getView().byId("idMartialStatus").setSelectedKey();
        this.getView().byId("idAppAddr").setValue("");
        this.getView().byId("idAppAddr2").setValue("");
        this.getView().byId("idAppDis").setValue("");
        this.getView().byId("idAppState").setValue("");
        this.getView().byId("idAppPin").setValue("");
        this.getView().byId("idApppan").setValue("");
        this.getView().byId("idAppadh").setValue("");
        this.getView().byId("idAppMobile").setValue("");
        this.getView().byId("idAppAccount").setValue("");
        this.getView().byId("idAppemployee").setSelectedKey();
        this.getView().byId("idAppemployeebank").setSelectedKey();
        this.getView().byId("idPFAccount").setValue("");
        this.getView().byId("ididenticationmark").setValue("");
        this.getView().byId("idappdob").setValue("");
        this.getView().byId("idage").setValue("");
        this.getView().byId("idminor").setSelectedKey();
        this.getView().byId("idchallenged").setSelectedKey();
        this.getView().byId("idGuaName").setValue("");

        this.getView().byId("idGuAddr").setValue("");
        this.getView().byId("idGuaAddr2").setValue("");
        this.getView().byId("idGuaDis").setValue("");
        this.getView().byId("idGuastate").setValue("");
        this.getView().byId("idGuaPin").setValue("");
        this.getView().byId("idGuarel").setValue("");
        this.getView().byId("idAppBranchNo").setValue("");
        this.getView().byId("idpenaccNo").setValue("");
        this.getView().byId("idsource").setSelectedKey();
        this.getView().byId("idsourcepension").setValue("");
        this.getView().byId("idpenamt").setValue("");
        this.getView().byId("idcheck").setSelected(false);
        this.getView().byId("idPFNo").setValue("");
        this.getView().byId("UploadCollection").setVisible(false);
        this.getView().byId("idEnterPF").setVisible(true);
        this.getView().byId("idApplication").setVisible(false);
        this.getView().byId("idcheck").setVisible(false);
        this.getView().byId("idSubmit").setVisible(false);
        this.getView().byId("idApply").setEnabled(true);

        this.getView().byId("idCancel").setVisible(false);


        if (this.image) {
          this.image.setSrc(null);
        }


        this.getView().getModel("AttachmentModel").setData([]);

        var attachData = this.getView().getModel("AttachModel").getData();

        for (var i in attachData.DocumentTypes) {

          attachData.DocumentTypes[0].FileName = "";

          attachData.DocumentTypes[0].EnableDelete = false;

          attachData.DocumentTypes[0].EnableAttach = true;

        }

        this.getView().getModel("AttachModel").setData(attachData);
      },


      onChangePfno: function (oEvent) {
        var pernr = oEvent.getSource().getValue();
        if (!isNaN(pernr)) {
          this.getView().byId("idPFNo").setValueState("None");
          this.getView()
            .getModel("DPoData")
            .read("/DeceasedSet(RequestId='',Pernr='" + pernr + "')", {
              urlParameters: {
                $expand: "Attachment",
              },
              success: function (oData, response) {

                this.getView().getModel("DPLocalMDL").setData(oData);

                this.getView()
                  .byId("idDecName")
                  .setValue(oData.PensionerName);
                this.getView()
                  .byId("idcadre")
                  .setValue(oData.PensionerCadre);
                this.getView()
                  .byId("idPensionAccount")
                  .setValue(oData.PensionBranch);

                this.getView().getModel(
                  "AttachmentModel",
                  oData.Attachment.results
                );
              }.bind(this),
              error: function (oError, response) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
                  .length;
                var sMessage = JSON.parse(oError.responseText).error.message
                  .value;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
              }.bind(this),
            });
        } else {
          var sMessage = this.oResourceBundle.getText("ValidPernrError");
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          this.getView().byId("idPFNo").setValueState("Error");
        }
      },

      onPressPrevious: function () {
        this.getOwnerComponent().getRouter().navTo("Pension");
      },

      fnCancelBranch: function () {
        this._oValueHelpDialogBranch.destroy();

      },
      onSearchBranchDescription: function (oEvent) {
        var sValue = oEvent.mParameters.newValue.toUpperCase();
        var aFiltersDesc = [];
        aFiltersDesc.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "ZbranchText", operator: sap.ui.model.FilterOperator.Contains, value1: sValue })
          ],

        }));

        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZhrSrchBranchSet',
          filters: aFiltersDesc,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });

      },
      // onSearch function for F4
      onSearchBranch: function (oEvent) {
        // var sValue = oEvent.getParameter("value");
        var sValue = oEvent.mParameters.newValue;
        var aFilters = [];
        aFilters.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "Zbbranch", operator: sap.ui.model.FilterOperator.Contains, value1: sValue }),
          ],
        }));

        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZhrSrchBranchSet',
          filters: aFilters,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });
      },

      onFileDeleted: function (oEvent) {
        this.deleteItemById(oEvent.getParameter("documentId"));
      },

      onStartUpload: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        if (cFiles > 0) {
          oUploadCollection.upload();
        }
      },

      onBeforeUploadStarts: function (oEvent) {
        var oSlug = new UploadCollectionParameter({
          name: "slug",
          value: oEvent.getParameter("fileName")
        });
        oEvent.getParameters().addHeaderParameter(oSlug);
      },

      onUploadComplete: function (oEvent) {
        var FileName = oEvent.getParameter("files")[0].fileName;
        var oUploadCollection = this.getView().byId("UploadCollection");
        for (var i = 0; i < oUploadCollection.getItems().length; i++) {
          if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
            break;
          }
        }
      },

      onSelectChange: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.setShowSeparators(oEvent.getParameters().selectedItem.getProperty("key"));
      },




      onPressAttach: function (oEvent) {
        this.doctype = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getObject().DocumentType;
        this.path = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getPath();
        var Atachflag = this.getView()
          .getModel("AttachModel")
          .getProperty(this.path).Attachment;
        if (Atachflag === "true") {
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error("Allow only one Attachment", {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          return;
        }

        if (!this._AttacmentDialog) {
          this._AttacmentDialog = sap.ui.xmlfragment(
            "Attach",
            "zterminalreq.Fragment.CustomAttachments",
            this
          );
          this.getView().addDependent(this._AttacmentDialog);
        }
        this._AttacmentDialog.open();
      },
      handleCloseAttachments: function () {
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();
      },

       onDeleteFile: function (oEvent) {
    var that = this;
    var oView = this.getView();
    var path = oEvent.getSource().getBindingContext("AttachModel").getPath();
    var oAttach = oView.getModel("AttachModel");
    var accModel = oView.getModel("AttachmentModel");
    var accData = accModel.getData();
    var name = oAttach.getProperty(path + "/FileName");
 
    var getName = function (f) { return f.Fname || f.Ename || f.FileName; };
 
    var removeByName = function (arr) {
        if (!Array.isArray(arr)) { return; }
        for (var i = arr.length - 1; i >= 0; i--) {
            if (getName(arr[i]) === name) { arr.splice(i, 1); }
        }
    };
 
    var clearLocal = function () {
    removeByName(accData);
    accData.forEach(function (f, idx) { f.Linum = String(idx); });
    accModel.setData(accData);
 
    // controller property copies
    removeByName(that.aUploadedAtttachArray);
    if (Array.isArray(that.excelContent)) {
        that.excelContent.forEach(removeByName);
    }
 
    // bare globals, only if they exist
    if (typeof aUploadedAtttachArray !== "undefined") {
        removeByName(aUploadedAtttachArray);
    }
    if (typeof excelContent !== "undefined" && Array.isArray(excelContent)) {
        excelContent.forEach(removeByName);
    }
 
    oAttach.setProperty(path + "/FileName", "");
    oAttach.setProperty(path + "/EnableDelete", false);
    oAttach.setProperty(path + "/EnableAttach", true);
};
 
    var oItem = accData.find(function (f) { return getName(f) === name; });
 
    // not found, or not saved on the server yet: local cleanup only
    if (!oItem || !oItem.RequestId) { clearLocal(); return; }
 
    var oModel = oView.getModel();
    oModel.remove(
        oModel.createKey("/AttachmentSet", {
            Pernr: oItem.Pernr,
            RequestId: oItem.RequestId,
            FileName: getName(oItem)
        }),
        {
            success: clearLocal,
            error: function () { sap.m.MessageBox.error("Delete failed"); }
        }
    );
},
 
      // onDeleteFile: function (oEvent) {
      //   var path = oEvent.getSource().getBindingContext("AttachModel").getPath();
      //   var selActData = path.split("/")[1];
      //   var accModel = this.getView().getModel("AttachmentModel");
      //   var accData = accModel.getData();
      //   for (var i in accData) {
      //     var name = this.getView().getModel("AttachModel").getProperty(path + "/FileName");
      //     if (accData[i].Fname === name) {
      //       accData.splice(i, 1);
      //     }
      //   }
      //   this.getView().getModel("AttachModel").setProperty(path + "/FileName", "");
      //   this.getView().getModel("AttachModel").setProperty(path + "/EnableDelete", false);
      //   this.getView().getModel("AttachModel").setProperty(path + "/EnableAttach", true);

      // },
      onChangeFile: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        excelContent = [];
        that = this;
        if (
          window.File &&
          window.FileReader &&
          window.FileList &&
          window.Blob
        ) {
          this.handleFileSelect(oEvent);
        } else {
        }

      },

      onAttachmentPress: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel",
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        //files with same name - not allowed
        var fileContent =
          oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        var uploadedFileNam = fileContent.name;
        var UI_items = oEvent.getSource().getItems();
        for (var a = 0; a < UI_items.length; a++) {
          if (uploadedFileNam == UI_items[a].getFileName()) {
            var msg =
              "Files cannot be uploaded with same name. Please rename the file and try uploading again";
            MessageBox.success(msg, {
              title: "Information",
            });
            oEvent.getSource().removeItem(a);
            return;
          }
        }

        excelContent = [];
        that = this;
        if (
          window.File &&
          window.FileReader &&
          window.FileList &&
          window.Blob
        ) {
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
          var Linum = j;
          var fname = file.name;
          var ftype = file.type;
          if (ftype === "image/jpeg") {
            ftype1 = ".JPG";
          } else if (
            ftype ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ) {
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
              Fdata: base64,
              MimeType: ftype,

            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var oModel = that.getView().getModel("AttachmentModel");
            var oModelData = oModel.getData();
            oModelData.push(xfdata);
          };
          if (FileReader.prototype.readAsBinaryString === undefined) {
            FileReader.prototype.readAsBinaryString = function (fileData) {
              var binary = "";
              var pt = this;
              var reader = new FileReader();
              reader.onload = function (readerEvt) {
                var bytes = new Uint8Array(reader.result);
                var length = bytes.byteLength;
                for (var i = 0; i < length; i++) {
                  binary += String.fromCharCode(bytes[i]);
                }
                pt.content = binary;
                $(pt).trigger("onload");
              };
              reader.readAsArrayBuffer(fileData);
              excelContent.push(filedata);
            };
          }
          reader.readAsBinaryString(file);
          j = j + 1;
        }
      },




      handleSaveAttachments: function (oEvent) {
        this.custattacharray.push({
          path: this.path,
        });
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        var Data = oUploadCollection.FUEl.files[0];

        var oDataModel = this.getView().getModel();
        if (this.doctype === "Photograph of applicant") {
          if (Data.type.substring(0, 5) !== "image") {
            var sMessage = "Please select a valid image";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            return;
          }

          var oUploadCollection = sap.ui.core.Fragment.byId(
            "Attach",
            "UploadCollection"
          );
          var Data = oUploadCollection.FUEl.files[0];
          var path = URL.createObjectURL(Data);
          this.image.setSrc(path);
        }


        var attachments = [];
        attachments.push(Data);

        var pernr = this.getView().getModel("DPLocalMDL").getProperty("/Pernr");
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/FileName", attachments[0].name);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableDelete", true);
        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableAttach", false);
      },

      submitAttachments: function () {
        var attachments = [];
        var attachData = this.getView().getModel("AttachmentModel").getData();
        var Uploaddata = this.getView().byId("UploadCollection").getItems();
        var oDataModel = this.getView().getModel("DPoData");
        if (Uploaddata.length > 0) {
          for (var i = 0; i < attachData.length; i++) {
            var obj = attachData[i];
            obj.childarray = [];
            for (var j = 0; j < Uploaddata.length; j++) {
              var obj1 = Uploaddata[j];
              if (obj.FileName === obj1.getFileName()) {
                obj.childarray.push(obj1);
                attachments.push(obj);
              }
            }
          }
          for (var i in attachments) {
            this.slug = attachments[i].Pernr + "|" + this.RequestId + "|" + attachments[i].FileName;
            var e = {
              "x-csrf-token": oDataModel.getSecurityToken(),
              slug: this.slug
            }
            jQuery.ajax({
              type: "POST",
              url: oDataModel.sServiceUrl + "/Attachment",
              headers: e,
              cache: false,
              contentType: false,
              processData: false,
              data: attachments[i],
              async: true,
              success: function (oData, response) {
                var data = oData;
              },
              error: function (error, response) {
                var error = error;
              }
            })
          }
        }
      },
      onAddAttach: function () {
        var Model = this.getView().getModel("AttachModel").getData();
        if (Model === undefined) {
          this.getView().getModel("AttachModel").setData([]);
        }
        Model.DocumentTypes.push({
          DocumentType: "Others",
          EnableAttach: true,
          FileName: "",
          EnableDelete: false
        });
        this.getView().getModel("AttachModel").setData(Model);
      },
      onDeleteAttach: function () {
        var selectedItem = this.getView()
          .byId("UploadCollection")
          .getSelectedItem()
          .getBindingContext("AttachModel")
          .getPath()
          .split("/")[2];
        var fileName = this.getView()
          .byId("UploadCollection")
          .getSelectedItem()
          .getBindingContext("AttachModel")
          .getObject().DocumentType;
        if (fileName == "Others") {
          var oModel = this.getView().getModel("AttachModel");
          var oData = oModel.getData();
          oData.DocumentTypes.splice(selectedItem, 1);
          this.getView().getModel("AttachModel").setData(oData);
        } else {
          var sMessage = "Mandatory documents can't be deleted";
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
        }
      },
      onPressDownload: function (oEvent) {
        this.path = oEvent.getSource().getBindingContext("oClaimHistoryModel").getPath();
        var RequestId = this.getView().getModel("oClaimHistoryModel").getProperty(this.path + "/RequestId");
        var pernr = RequestId.substring(16, 23);
        var sServiceURL = this.getView().getModel("DPoData").sServiceUrl;
        var URI = sServiceURL + "/AttachmentSet(Pernr='" + pernr + "',RequestId='" + RequestId + "',FileName='SANCTION_LETTER.PDF')/$value";
        window.open(URI);
      },
     
    });
  },

);


