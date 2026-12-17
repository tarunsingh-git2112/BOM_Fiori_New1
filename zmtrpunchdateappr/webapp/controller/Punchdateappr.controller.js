sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Text",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/library",
    "sap/m/MessageBox",


],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, Dialog, Label, Text, TextArea, Button, MobileLibrary, MessageBox) {
        "use strict";

        return Controller.extend("zmtrpunchdateappr.controller.Punchdateappr", {
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('Punchappr').attachPatternMatched(this._onObjectMatched, this);

            },
            _onObjectMatched: function (oRoute) {
                var sPernr,
                    oFlag = "FN",
                    oArg = oRoute.getParameter('arguments'),
                    oReqID = oArg.RequestId,
                    sPernr = oArg.PfNo,
                    oApprModel = new JSONModel([]);
                this.getView().setModel(oApprModel, "oApprModel");
                var oLocalModel = new JSONModel({
                    "MessageStripVisible":false
                });
                this.getView().setModel(oLocalModel, "oLocalModel");
                this.Headerdata = [];              
                this.getView().setBusy(true);
                this.getOwnerComponent().getModel("Apprpunch").read("/HEADERSet(RequestId='" + oReqID + "',Pernr='" + sPernr + "',TransferType='',flag='" + oFlag + "')", {
                    success: function (oData, response) {
                        this.getView().setBusy(false);
                        this.Headerdata.push(oData);
                        if (!!oData) {
                            if (oData.Error !== "") {
                                MessageBox.error(oData.Error);
                                this.getView().getModel("oApprModel").setProperty("/", []);
                            } else {
                                this.getView().getModel("oApprModel").setProperty("/", oData);
                                if(oData.JoiningDate !== null && oData.ActJoiningDate !== null){
                                    if (oData.ActJoiningDate.getTime() > oData.JoiningDate.getTime()) {
                                        sap.m.MessageBox.information("Actual Joining Date is greater than Joining Date", {
                                            title: "Information",
                                            actions: [MessageBox.Action.OK],
                                            emphasizedAction: sap.m.MessageBox.Action.OK,
                                            onClose: function (oAction) {
                                                if (oAction === "OK") {
                                                    //this.getView().getModel("oPModel").setProperty("/JoiningDate", "");                                    
                                                }
                                            }
                                        });
                                    }
                                }
    
                            }
                            this.getView().getModel("oApprModel").refresh(true);
                        }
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

            },


            onPressValueHelp: function (oEvent) {

                this._oValueHelpDialog = sap.ui.xmlfragment("familyFrag",
                    "zmtrpunchdateappr.Fragment.Subarea",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialog);
                this.oValue = oEvent.getSource();
                this._oValueHelpDialog.open();
                this._oValueHelpDialog.setModel(this.joboValueHelpModel);
                this.oMultiInputjob1 = this.getView().byId("idSubarea");

            },
            onConfirm: function (oEvent) {
                this.oMultiInputjob1.removeAllTokens();
                this.PersSubAreaText = oEvent.getSource().getBindingContext().getProperty("PersSubAreaText");
                this.PersSubArea = oEvent.getSource().getBindingContext().getProperty("PersSubArea");
                this.oMultiInputjob1.addToken(new sap.m.Token({
                    text: this.PersSubAreaText
                }));
                this._oValueHelpDialog.destroy();
            },
           fnCancel: function () {
                this._oValueHelpDialog.destroy();

            },
            onDateChange: function (oEvent) {
                var oValidDate = oEvent.getParameter('valid');
                var oJoinValue = this.getView().getModel("oApprModel").getProperty("/JoiningDate");
               var oActJoinValue = this.getView().getModel("oApprModel").getProperty("/ActJoiningDate");

                if (!oValidDate) {
                    oEvent.getSource().setValueState("Error");
                    oEvent.getSource().setValueStateText("Joining date should be filled in format DD/MM/YYYY");
                } else {
                    oEvent.getSource().setValueState("None");
                }
                if(oJoinValue !== null && oActJoinValue !== null){
                    if (oActJoinValue.getTime() > oJoinValue.getTime()) {
                        sap.m.MessageBox.information("Actual Joining date is greater than Proposed Joining date, hence, punch leave or Tour details if any", {
                            title: "Information",
                            actions: [MessageBox.Action.OK],
                            emphasizedAction: sap.m.MessageBox.Action.OK,
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    //this.getView().getModel("oPModel").setProperty("/JoiningDate", "");                                    
                                }
                            }
                        });
                    }
                }
    
    
            },
            _fnValidateError: function () {
                var oMsg = "";
                var oSubarea = this.getView().byId("idSubarea");
                var oJoinDate = this.getView().byId("idDatePicker");
                if (oSubarea.getTokens() <= 0) {
                    oMsg = oMsg + "SubArea is Mandatory " + "\n";

                }
                if (oJoinDate.getValue() === "") {
                    oMsg = oMsg + "Joing date is Mandatory" + "\n";
                }
                if (oJoinDate.getValueState() === "Error") {
                    oMsg = oMsg + "Joing date should be filled with correct value" + "\n";
                }
                return oMsg;

            },
            onPressApprove: function () {
                var oValid = this._fnValidateError();
                if (oValid !== "") {
                    MessageBox.error(oValid);
                    return false;
                }
                var value = "A";
                this.onUpdatedata(value);

            },
            onUpdatedata: function (value) {
                var that = this;
                sap.ui.core.BusyIndicator.show();
                // var value ="A";
                this.Headerdata[0].RequestStatus = value;
                this.Headerdata[0].Btrtl = this.PersSubArea;
                var oModel = this.getView().getModel("Apprpunch");
                oModel.setUseBatch(false);
                oModel.create("/HEADERSet", this.Headerdata[0], {
                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        
                        if(oData.Error!==""){
                            sap.m.MessageBox.error(oData.Error);
                            return false;
                        }
                        else{
                            this.oMultiInputjob1.removeAllTokens();
                            sap.m.MessageBox.success(
                                "Request has been Approved", {
                                title: "Information",
                                actions: [sap.m.MessageBox.Action.OK],
                                onClose: function (oAction) {
                                    if (oAction === "OK") {
                                        that.onPressNavbutton();
                                    }
                                }
                            });
                        }
                       
                    }.bind(this),
                    error: function (error, response) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageToast.show("Error");
                        var data = JSON.parse(error.responseText);
                        if (data) {
                            var Mssg = data.error.message.value;
                            that.onfunctionerror(Mssg);
                        }
                    }.bind(this)

                });
            },

            onfunctionerror: function (Mssg) {
                var that = this;
                sap.m.MessageBox.error(
                    Mssg, {
                    title: "Information",
                    actions: [sap.m.MessageBox.Action.OK],
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onPressNavbutton();
                        }
                    }
                });
            },

            onPressNavbutton: function () {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("Mainapprlist");
            },


        });
    });
