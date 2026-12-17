sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "ztbexitrequest/model/formatter",
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, MessageBox, formatter) {
        "use strict";

        var that,
            iPernr,
            iLoginPernr,
            iSwitchUserPernr,
            bSwitchUser,
            sReqId,
            oBackEndModel,
            oViewModel,
            oHeaderMDL,
            oHistoryMDL;

        return Controller.extend("ztbexitrequest.controller.RequestHistory", {

            onInit: function () {
                that = this;
                that.getOwnerComponent().getRouter().getRoute("RequestHistory").attachPatternMatched(that.onObjectMatched, that);
            },

            onObjectMatched: async function (oEvent) {

                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                iLoginPernr = fnGetuser.substring(2, 7);
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("idCreate").setVisible(false);
                    return;
                }

                // iLoginPernr = "35720";
                // iLoginPernr = "19415";
                // iLoginPernr = "13226";

                iSwitchUserPernr = "";
                sReqId = "";
                bSwitchUser = false;
                oBackEndModel = that.getOwnerComponent().getModel();

                oViewModel = new JSONModel({
                    busyPage: false,
                    BusyHistory: false,
                });
                that.getView().setModel(oViewModel, "ViewModel");

                oHeaderMDL = new JSONModel([]);
                that.getView().setModel(oHeaderMDL, "HeaderMDL");

                oHistoryMDL = new JSONModel([]);
                that.getView().setModel(oHistoryMDL, "HistoryMDL");

                await that.fnGetHeaderDetails(iLoginPernr);
                that.fnGetHistoryDetails(sReqId, iLoginPernr);
            },

            fnGetHeaderDetails: async function (iPernr) {
                oViewModel.setProperty("/busyPage", true);
                await new Promise((resolve, reject) => {
                    oBackEndModel.read("/EmployeeInfoSet(Pernr=" + iPernr + ",ScreenType='')", {
                        success: function (oData, response) {
                            oHeaderMDL.setData(oData);
                            oViewModel.setProperty("/busyPage", false);
                            return resolve(oData);
                        },
                        error: function (error, response) {
                            sap.m.MessageBox.error(JSON.parse(error.responseText).error.message.value);
                            oViewModel.setProperty("/busyPage", false);
                            return reject(error);
                        }
                    })
                });
            },

            fnGetHistoryDetails: async function (sReqId, iPernr) {
                // try {
                oViewModel.setProperty("/BusyHistory", true);
                await new Promise((resolve, reject) => {
                    oBackEndModel.read("/ExitDetails(ReqId='" + sReqId + "',Pernr='" + iPernr + "',Tab='',Dec='')", {
                        urlParameters: {
                            "$expand": "History"
                        },
                        success: function (oData, response) {
                            oHistoryMDL.setData(oData.History.results);
                            oViewModel.setProperty("/HistoryTableLength", oData.History.results.length);
                            oHistoryMDL.refresh();
                            oViewModel.setProperty("/BusyHistory", false);
                            return resolve(oData);
                        },
                        error: function (error, response) {
                            sap.m.MessageBox.error(JSON.parse(error.responseText).error.message.value);
                            oViewModel.setProperty("/BusyHistory", false);
                            return reject(error);
                        }
                    })
                });
            },

            onPressNext: function (oEvent) {
                var Obj = oEvent.getSource().getBindingContext("HistoryMDL").getObject();
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("View1", {
                    ReqId: Obj.Reqid,
                    Pernr: Obj.Pernr,
                    SwitchUser: bSwitchUser
                });
            },

            onPressCreate: function (oEvent) {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                if (iSwitchUserPernr == "") {
                    iPernr = iLoginPernr;
                } else {
                    iPernr = iSwitchUserPernr;
                }
                var sRequestID = " ";
                oRouter.navTo("View1", {
                    ReqId: sRequestID,
                    Pernr: iPernr,
                    SwitchUser: bSwitchUser
                });
            },

            onPressSwitchUser: function () {
                if (!that.SwitchUser) {
                    that.SwitchUser = sap.ui.xmlfragment("SwitchUser",
                        "ztbexitrequest.fragment.SwitchUser", that);
                    that.getView().addDependent(that.SwitchUser);
                }
                that.SwitchUser.open();
                that.getView().byId("idSwitchUserBtn").setType("Emphasized");
                that.getView().byId("idSelfUserBtn").setType("Transparent");
            },

            onPressSwitchUserValueHelp: function () {
                if (!that.ValueHelp) {
                    that.ValueHelp = sap.ui.xmlfragment("ValueHelp",
                        "ztbexitrequest.fragment.ValueHelpDialogFilterbarWithSuggestions", that);
                    that.getView().addDependent(that.ValueHelp);
                }
                that.ValueHelp.open();

                that.oValueHelpModel = that.getOwnerComponent().getModel("ValueHelpData");
                iSwitchUserPernr = sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").getValue();
                if (iSwitchUserPernr == "") {
                    iSwitchUserPernr = "*";
                }
                var uri = "(p_pernr='" + iSwitchUserPernr + "',p_branch='N',p_ZZONE='N')/Set";
                that.ValueHelp.setModel(that.oValueHelpModel);
                sap.ui.core.Fragment.byId("ValueHelp", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("ValueHelp", "template").clone(),
                    templateShareable: false,
                });

            },

            onPressPernr: function (oEvent) {
                sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
                that.ValueHelp.destroy();
                that.ValueHelp = null;
            },

            onSearchPernr: function (oEvent) {
                var sSearchedPernr = oEvent.mParameters.query;
                iSwitchUserPernr = sSearchedPernr;
                if (iSwitchUserPernr == "") {
                    iSwitchUserPernr = "*";
                }
                var uri = "(p_pernr='" + iSwitchUserPernr + "',p_branch='N',p_ZZONE='N')/Set";
                that.ValueHelp.setModel(that.oValueHelpModel);
                sap.ui.core.Fragment.byId("ValueHelp", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("ValueHelp", "template").clone(),
                    templateShareable: false,
                });
            },

            onPressCancelValueHelp: function () {
                that.ValueHelp.destroy();
                that.ValueHelp = null;
            },

            onChangeSwitchUserPernr: function (oEvent) {
                var sEnteredPernr = oEvent.mParameters.value;
                iSwitchUserPernr = sEnteredPernr;
                if (iSwitchUserPernr == "") {
                    iSwitchUserPernr = "*";
                }
                var uri = "(p_pernr='" + iSwitchUserPernr + "',p_branch='N',p_ZZONE='N')/Set";
                that.ValueHelp.setModel(that.oValueHelpModel);
                sap.ui.core.Fragment.byId("ValueHelp", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("ValueHelp", "template").clone(),
                    templateShareable: false,
                });
            },

            onPressOKSwitchUser: async function () {
                iSwitchUserPernr = sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").getValue();
                that.SwitchUser.destroy();
                that.SwitchUser = null;
                if (iSwitchUserPernr !== "") {
                    that.getView().byId("idSwitchUserBtn").setType("Emphasized");
                    that.getView().byId("idSelfUserBtn").setType("Transparent");
                    await that.fnGetHeaderDetails(iSwitchUserPernr);
                    that.fnGetHistoryDetails(sReqId, iSwitchUserPernr);
                    bSwitchUser = true;
                } else {
                    sap.m.MessageToast.show("Enter Employee Number");
                }
            },

            onPressCancelSwitchUser: function () {
                that.SwitchUser.destroy();
                that.SwitchUser = null;
            },

            onPressSelfUser: async function (oEvent) {
                that.getView().byId("idSelfUserBtn").setType("Emphasized");
                that.getView().byId("idSwitchUserBtn").setType("Transparent");
                if (oEvent.getSource().getType() !== "Emphasized") {
                    await that.fnGetHeaderDetails(iLoginPernr);
                    that.fnGetHistoryDetails(sReqId, iLoginPernr);
                    bSwitchUser = false;
                } else {
                    sap.m.MessageToast.show("Already in self mode");
                }
            },
        });
    });