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
    return Controller.extend("zterminalreq.controller.Pension", {
      onInit: function () {
        that = this;
        PensionLocalMDL = new JSONModel([]);
        this.getView().setModel(PensionLocalMDL, "PensionLocalMDL");
        PensionLocalMDL.setSizeLimit("10000");
        this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", true);
        this.getView().getModel("PensionLocalMDL").setProperty("/DetailsVisible", false);
        this.getView().getModel("PensionLocalMDL").setProperty("/MonthyrVisible", false);
        this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", false);
        this.getView().getModel("PensionLocalMDL").setProperty("/onProbation", false);
        // this.getFestAdvDetails(oUser);
        var oClaimHistoryModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(oClaimHistoryModel, "oClaimHistoryModel");
        var oPayDetailsModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(oPayDetailsModel, "oPayDetailsModel");

        var oPensionTypeModel = new sap.ui.model.json.JSONModel({
          "PensionTypes": [

            { "PensionType": "" },

            {
              "PensionType": "SuperAnnuation"
            },
            {
              "PensionType": "VRS"
            },
            {
              "PensionType": "Resignation"
            },
            {
              "PensionType": "Compulsory Retirement Service"
            },
            // {
            //   "PensionType": "Invalid Pension"
            // },
            {
              "PensionType": "Provisional Pension"
            },

            {
              "PensionType": "Compassionate Allowance"
            },
            {
              "PensionType": "Ex-Gratia"
            },
            {
              "PensionType": "Family Pension"
            },
            {
              "PensionType": "Deceased Employee pension"
            }
          ]
        });
        this.getView().setModel(oPensionTypeModel, "oPensionTypeModel");

        var AttachmentModel = new sap.ui.model.json.JSONModel();
        AttachmentModel.setData([]);
        this.getView().setModel(AttachmentModel, "AttachmentModel");
        // this.refreshData();
        this.getOwnerComponent().getRouter().getRoute("Pension").attachPatternMatched(this._onObjectMatched, this);

      },
      _onObjectMatched: function () {
        // this.getView().byId("idRetirementDate").setValue("");
        this.getView().byId("idPensionType").setSelectedKey("");
      },


      // onAfterRendering: function () {

      // },

      onChangeRetirementDate: function (oEvent) {
        this.getView().getModel("oGlobalModel").setProperty("/RetirementDate", oEvent.getSource().getDateValue());
      },

      onPressApply: function () {
        var PName;
          var value = this.getView().byId("idPensionType").getSelectedKey();
        this.getView().getModel("oGlobalModel").setProperty("/PensionType", value);
        
        if (value) {
          switch (value) {
            case "Compulsory Retirement Service":
              PName = "CRS Pension Application";
              localStorage.setItem('PensionType', value); //Set value (15.12.2023)
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "CRS Pension Application");
              this.getOwnerComponent().getRouter().navTo("crsPension");
              break;
            case "SuperAnnuation":
              PName = "SuperAnnuation Pension Application";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "SuperAnnuation Pension Application");
              // this.getView().getModel("oGlobalModel").setProperty("/pensionType", "SA");

              this.getOwnerComponent().getRouter().navTo("crsPension");
              break;
            case "VRS":
              PName = "VRS Pension Application";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "VRS Pension Application");

              this.getOwnerComponent().getRouter().navTo("crsPension");
              break;
            case "Resignation":
              PName = "Resignation Pension Application";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "Resignation Pension Application");

              this.getOwnerComponent().getRouter().navTo("crsPension");
              
              break;
            case "Provisional Pension":
              PName = "Provisional Pension Application";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "Provisional Pension Application");

              this.getOwnerComponent().getRouter().navTo("crsPension");
              
              break;
            case "Compassionate Allowance":
              PName = "Compassionate Allowance Application";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "Compassionate Allowance Application");

              this.getOwnerComponent().getRouter().navTo("crsPension");
              break;
            case "Invalid Pension":
              localStorage.setItem('PensionType', value); //Set value
              this.getOwnerComponent().getRouter().navTo("invalidPension");
              break;
            case "Family Pension":
              PName = "Application for conversion to Family Pension";
              localStorage.setItem('PensionType', value); //Set value
              localStorage.setItem('PageName', PName); //Set value
              this.getView().getModel("oGlobalModel").setProperty("/PageName", "Application for conversion to Family Pension");

              this.getOwnerComponent().getRouter().navTo("familyPension");
              break;
            case "Deceased Employee pension":
              localStorage.setItem('PensionType', value); //Set value
              this.getOwnerComponent().getRouter().navTo("deceasedPension");
              break;
            default:
          }
        } else {
          sap.m.MessageBox.error("Please select Pension Type to proceed");
        }
        // } else {
        //   sap.m.MessageBox.error("Please enter Retirment Date to proceed");
        // }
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
      }
    });
  });
