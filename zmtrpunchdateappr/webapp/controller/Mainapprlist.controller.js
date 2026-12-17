sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "zmtrpunchdateappr/model/formatter"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, formatter) {
        "use strict";

        return Controller.extend("zmtrpunchdateappr.controller.Mainapprlist", {
            formatter: formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('Mainapprlist').attachPatternMatched(this._onObjectMatched, this);
                if (sap.ushell) {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    this.PfNo = fnGetuser.substring(2, 7);
                    //this.PfNo = "34514";
                     //this.PfNo ='21577';
                } else {
                    // this.PfNo = "00022924";
                }

            },
            _onObjectMatched: function () {
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) ||                                         (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });

                    return;
                }
                var oModel = new sap.ui.model.json.JSONModel();
                this.getView().setModel(oModel, "RotationModel");
                var oModel = new sap.ui.model.json.JSONModel();
                this.getView().setModel(oModel, "HistoryModel");

                var oFor = "FN";
                this.getView().setBusy(true);
                this.getOwnerComponent().getModel("Apprlist").read("/HeaderSet(Pernr='" + this.PfNo + "',For='" + oFor + "')", {
                    urlParameters: {
                        "$expand": "Relieving"
                    },

                    success: function (oData, response) {
                        this.getView().setBusy(false);
                        this.getView().getModel("RotationModel").setProperty("/", oData);

                        this.getView().getModel("RotationModel").refresh(true);

                    }.bind(this),
                    error: function (error, response) {
                        this.getView().setBusy(false);
                        var oMes = "Something went wrong while fetching the data,Please try again";
                        if (!!error.responseText) {
                            var oText = JSON.parse(error.responseText);
                            if (!!oText.error) {
                                oMes = oText.error.message.value
                            }
                        }
                        MessageBox.error(oMes);
                    }.bind(this)


                });
                var filters = [];
                filters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, this.PfNo));
                this.getOwnerComponent().getModel("Apprlist").read("/HistorySet", {
                    filters: filters,
                    success: function (oData, response) {
                        this.getView().getModel("HistoryModel").setProperty("/", oData.results);
                        //  this.getView().getModel("AttachModel").setData(oData.results);
                        this.getView().getModel("HistoryModel").refresh(true);

                    }.bind(this),
                    error: function (error, response) {

                    }.bind(this)

                });
            },
            onPressIcon: function (oEvent) {
                var Obj = oEvent.getSource().getBindingContext("RotationModel").getObject();
                var PfNo = Obj.Pernr;
                var RequestId = Obj.RequestId;
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("Punchappr", {
                    RequestId: RequestId,
                    PfNo: PfNo
                });
            },
            //new change
            onLiveSearchTable: function (oEvent) {
                var that = this;
                var aFilter = [];
                var orFilter = [];
                var sValue = oEvent.getParameters().newValue.trim();
                orFilter.push(new sap.ui.model.Filter("ReqId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Name", sap.ui.model.FilterOperator.Contains, sValue));
                //orFilter.push(new sap.ui.model.Filter("RequestedDate", sap.ui.model.FilterOperator.Contains, sValue));
                //  orFilter.push(new sap.ui.model.Filter("AllowType", sap.ui.model.FilterOperator.Contains, sValue));
                aFilter.push(new sap.ui.model.Filter(orFilter, false));
                this.getView().byId("idApprTable").getBinding("rows").filter(aFilter);
            },
            Status: function (sValue) {
                if (sValue === "P") {
                    return "Pending";
                } else if (sValue === "A") {
                    return "Approved";
                } else if (sValue === "R") {
                    return "Rejected";
                }
            },
            onSearchTable: function (oEvent) {
                var that = this;
                var aFilter = [];
                var orFilter = [];
                var sValue = oEvent.getParameters().newValue.trim();
                orFilter.push(new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Type", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ProcessedDate", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ApprovalDate", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ReqStatus", sap.ui.model.FilterOperator.Contains, sValue));



                aFilter.push(new sap.ui.model.Filter(orFilter, false));
                this.getView().byId("idClaimHistoryTable").getBinding("rows").filter(aFilter);
            },

            State: function (sValue) {
                if (sValue === "P") {
                    return "Warning";
                } else if (sValue == "A") {
                    return "Success";
                } else {
                    return "Error";
                }
            }

        });
    });
