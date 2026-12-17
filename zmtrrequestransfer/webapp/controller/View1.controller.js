

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "zmtrrequestransfer/model/formatter"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, formatter) {
        "use strict";
        return Controller.extend("zmtrrequestransfer.controller.View1", {
            formatter: formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute("RouteView1").attachPatternMatched(this._onObjectMatched, this);

            },
            _onObjectMatched: function () {
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    return;
                }
                else {
                    // this.getView().byId("idAtreqid").setVisible(false);
                    if (sap.ushell) {
                        var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                        if (fnGetuser !== "DEFAULT_USER") {
                            this.PfNo = fnGetuser.substring(2, 7);
                        }
                        else {
                            // this.PfNo = "21399"
                            this.PfNo = "15440"
                            // "14295";
                            // "25265";
                        }
                    }
                    else {
                        // this.PfNo = "21399";
                        this.PfNo = "15440";
                    }

                    //Model 
                    // var oModel = new sap.ui.model.json.JSONModel();
                    // this.getView().setModel(oModel, "RotationModel");

                    this.getOwnerComponent().getModel().read("/HeaderSet(Pernr='" + this.PfNo + "')", {
                        urlParameters: {
                            "$expand": "Transfer"
                        },
                        success: function (oData, response) {
                            this.getView().getModel("RotationModel").setProperty("/", oData);
                            // this.getView().getModel("oReqModel").setProperty("/", oData.Transfer.results);
                            this.getView().getModel("RotationModel").refresh(true);
                        }.bind(this),
                        error: function (error, response) {
                            var oMes = "Something went wrong while fetching the data,Please try again";
                            if (!!error.responseText) {
                                var oText = JSON.parse(error.responseText);
                                if (!!oText.error) {
                                    oMes = oText.error.message.value
                                }
                            }
                            sap.m.MessageBox.error(oMes);
                        }.bind(this)
                    });
                    var mParameters = {};
                    var oFilter = new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, this.PfNo);
                    mParameters.filters = [oFilter];
                    mParameters.success = function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();

                        var oHistoryModel = new sap.ui.model.json.JSONModel();
                        this.getView().setModel(oHistoryModel, "HistoryModel");
                        this.getView().getModel("HistoryModel").setProperty("/", oData);
                        this.getView().getModel("HistoryModel").refresh(true);
                    }.bind(this),
                        mParameters.error = function (err) {
                            sap.m.MessageToast.show(JSON.parse(error.responseText).error.message.value);
                        }
                    this.getOwnerComponent().getModel().read("/HistorySet", mParameters);
                }
            },
            onPress: function (oEvent) {
                debugger;
                var Req = oEvent.getParameters().rowBindingContext.getProperty("RequestId");

                if (Req.includes("RT") === true) {
                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                    this.getView().getModel("oReqModel").setProperty("/", oEvent.getParameters().rowBindingContext.getObject());
                    oRouter.navTo("View1Details", {

                        Pernr: oEvent.getParameters().rowBindingContext.getProperty("Pernr"),
                        RequestId: oEvent.getParameters().rowBindingContext.getProperty("RequestId"),
                        Apptype: oEvent.getParameters().rowBindingContext.getProperty("ReqTrType"),
                        ApprLevel: oEvent.getParameters().rowBindingContext.getProperty("ApprovalStatus"),
                    });
                }
                if (Req.includes("NB") === true) {
                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                    this.getView().getModel("oReqModel").setProperty("/", oEvent.getParameters().rowBindingContext.getObject());
                    oRouter.navTo("History", {

                        Pernr: oEvent.getParameters().rowBindingContext.getProperty("Pernr"),
                        RequestId: oEvent.getParameters().rowBindingContext.getProperty("RequestId"),
                        Apptype: oEvent.getParameters().rowBindingContext.getProperty("ReqTrType"),
                        ApprLevel: oEvent.getParameters().rowBindingContext.getProperty("ApprovalStatus"),
                    });
                }
                if (Req.includes("ART") === true) {
                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                    this.getView().getModel("oReqModel").setProperty("/", oEvent.getParameters().rowBindingContext.getObject());
                    oRouter.navTo("Admin", {

                        Pernr: oEvent.getParameters().rowBindingContext.getProperty("Pernr"),
                        RequestId: oEvent.getParameters().rowBindingContext.getProperty("RequestId"),
                        Apptype: oEvent.getParameters().rowBindingContext.getProperty("ReqTrType"),
                        ApprLevel: oEvent.getParameters().rowBindingContext.getProperty("ApprovalStatus"),
                    });
                }
            },
            onLiveSearchTable: function (oEvent) {
                var that = this;
                var aFilter = [];
                var orFilter = [];
                var sValue = oEvent.getParameters().newValue.trim();
                orFilter.push(new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Sname", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("CadreDesignation", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zcadre", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("BranchText", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zbranch", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZoneText", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zzone", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("CreateDate", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("RequestStatus", sap.ui.model.FilterOperator.Contains, sValue));

                aFilter.push(new sap.ui.model.Filter(orFilter, false));

                // if (sValue) {
                this.getView().byId("idJobTable").getBinding("rows").filter(aFilter);
                // }
                //  else {
                //     var filters = [];
                //     if (sap.ushell) {
                //         //var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                //         //var Pfno = fnGetuser.substring(2, 7);
                //         // var Pfno = "15211";
                //         //  var Pfno = "28831";
                //         //   var Pfno = "17220";
                //           var Pfno = "33343";
                //          //var Pfno = "21770";

                //     }
                //     else {
                //         //var Pfno = "23611";
                //         var Pfno = "33343";

                //     }
                //     // filters.push(new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.EQ, Pfno));
                //     this.getView().byId("idApprTable").getBinding("rows").filter(filters.length === 0 ? filters : new sap.ui.model.Filter(filters, false));
                //     this.getView().getModel("oApprlistModel").setData([]);
                //     this.getView().getModel("oApprlistModel").refresh();
                //     filters.push(new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.EQ, Pfno));
                //     this.getView().getModel().read("/ApprovalListSet", {
                //         filters: filters,
                //         success: function (oData, response) {
                //             that.getView().getModel("oApprlistModel").setData(oData.results);
                //         }.bind(this),
                //         error: function (error, response) {

                //         }.bind(this)

                //     });

                // }
            },

        });
    });
