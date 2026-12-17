sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, JSONModel) {
    "use strict";
    var MainLocalMDL; // removed `that`; we’ll keep context on `this`

    return Controller.extend("zterminalreq.controller.Master", {
      onInit: function () {
        // Make Master controller available globally so other controllers can call it
        if (typeof window !== "undefined") {
          window.MasterView = this;
        }

        // DO NOT rely on this until fragment is opened (it will be null initially)
        this._oMultiInput = sap.ui.getCore().byId("idSwitchUserInput");
        this.branch = "N";
        this.zone = "N";

        MainLocalMDL = new JSONModel([]);
        this.getView().setModel(MainLocalMDL, "MainLocalMDL");
        MainLocalMDL.setSizeLimit(10000); // number, not string

        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.attachRouteMatched(this.routeMatched, this);
      },

      // To show current selected view (when page is refreshed)
      routeMatched: function (oEvent) {
        var oParameters = oEvent.getParameters();
        var sRouteName = oParameters.name; // Our route name
        if (sRouteName === "Pension") {
          this.onPressPension();
        } else if (sRouteName === "PF") {
          this.onPressPF();
        } else if (sRouteName === "PFCertificate") {
          this.onPressPFCertificate();
        }
      },

      onPressPension: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("Pension");
        this.getOwnerComponent().getRouter().navTo("Pension");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressPF: function () {
        this.getOwnerComponent().getRouter().navTo("PF");
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("PF");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/PFTitle", "Provident fund / Gratuity Application");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressGratuity: function () {
        this.getOwnerComponent().getRouter().navTo("PF");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/PFTitle", "Provident fund / Gratuity Application");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressLifeCertificate: function () {
        this.getOwnerComponent().getRouter().navTo("LifeCertificate");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressPPOCertificate: function () {
        this.getOwnerComponent().getRouter().navTo("PPOCertificate");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressNomination: function () {
        this.getOwnerComponent().getRouter().navTo("Nomination");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressRetireeCom: function () {
        this.getOwnerComponent().getRouter().navTo("RetireeCom");
        this.getView()
          .getModel("oGlobalModel")
          .setProperty("/Layout", "TwoColumnsMidExpanded");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PensionBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PfBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/GratuityBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/LifeCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PPOCertificateBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/NominationBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/RetireeComBtnType", "Emphasized");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/PLExitBtnType", "Transparent");
        this.getView()
          .getModel("MainLocalMDL")
          .setProperty("/BPSBtnType", "Transparent");
      },

      onPressPLEncashOnExit: function () {
        var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
        var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
          target: {
            semanticObject: "TerminalBenefits",
            action: "plrequest"
          },
        })) || "";
        oCrossAppNavigator.toExternal({
          target: {
            shellHash: hash
          }
        });
      },

      onPressBPSSanction: function () {
        var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
        var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
          target: {
            semanticObject: "TerminalBenefits",
            action: "BPS"
          },
        })) || "";
        oCrossAppNavigator.toExternal({
          target: {
            shellHash: hash
          }
        });
      },

      // =========================
      // SWITCH USER (works via global MasterView)
      // =========================

      /**
       * Opens Switch User dialog.
       * @param {sap.ui.base.Event} oEvent
       * @param {sap.ui.core.mvc.Controller} oSource - calling controller (e.g., crsPension)
       * @param {string} oModel - model name on calling controller (e.g., "PLocalMDL")
       */
      onPressSwitchUser: function (oEvent, oSource, oModel) {
        // remember who called and which model to use
        this._switchUserSource = oSource;
        this._switchUserModel = oModel;

        if (!this.oSwitchUserDialog) {
          this.oSwitchUserDialog = sap.ui.xmlfragment(
            "zterminalreq.Fragment.SwitchUserDialog",
            this
          );
          this.getView().addDependent(this.oSwitchUserDialog);
        }
        this.oSwitchUserDialog.open();
      },

      onSwitchUserOk: function () {
        var otherUser = sap.ui.getCore().byId("idSwitchUserInput").getValue();
        if (otherUser) {
          // close + cleanup dialog
          this.oSwitchUserDialog.close();
          sap.ui.getCore().byId("idSwitchUserInput").setValue("");
          this.oSwitchUserDialog.destroy();
          this.oSwitchUserDialog = null;

          // use the calling controller and model we stored
          var oSourceCtrl = this._switchUserSource;
          var sModelName = this._switchUserModel;

          if (!oSourceCtrl || !sModelName) {
            // safety guard
            return;
          }

          // get current user from calling controller's model
          var oUser = oSourceCtrl
            .getView()
            .getModel(sModelName)
            .getProperty("/Pernr");

          // delegate action back to calling controller, based on model name
          switch (sModelName) {
            case "PLocalMDL":
            case "PfLocalMDL":
              oSourceCtrl.getPensionDetails(oUser, otherUser);
              break;
            case "oPPOMDL":
              oSourceCtrl.getEmployeeDetails(oUser, otherUser);
              break;
            case "InvHeader":
              oSourceCtrl.fnGO(otherUser);
              break;
            case "oDataModel":
              oSourceCtrl.oDataFetch(oUser, otherUser);
              break;
          }

          // clear stored refs
          this._switchUserSource = null;
          this._switchUserModel = null;
        } else {
          this.oSwitchUserDialog.close();
        }
      },

      onSwitchUserCancel: function () {
        if (this.oSwitchUserDialog) {
          this.oSwitchUserDialog.destroy();
          this.oSwitchUserDialog = null;
        }
        this._switchUserSource = null;
        this._switchUserModel = null;
      },

      // =========================
      // VALUE HELP / SEARCH (unchanged except for small safety fixes if any)
      // =========================

      onSearch: function (oEvent) {
        // var sValue = oEvent.getParameter("value");
        var sValue = oEvent.mParameters.query;
        this.CompanyCode = sValue;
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

      handleValueHelpSelected: function (oEvent) {
        var oSelectedItem = oEvent.getParameter("selectedItem");
        this.EmpInput.setValue(
          oSelectedItem.getBindingContext().getObject().PERNR
        );
      },

      onConfirm: function (oEvent) {
        sap.ui
          .getCore()
          .byId("idSwitchUserInput")
          .setValue(
            oEvent.getSource().getBindingContext().getProperty("PERNR")
          );
        this._oValueHelpDialog.destroy();
      },

      fnCancel: function () {
        this._oValueHelpDialog.destroy();
        this.CompanyCode = "*";
        this.branch = "N";
        this.zone = "N";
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
        // this.getView("TaxDecl").addDependent(this._oValueHelpDialog);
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
    });
  }
);
