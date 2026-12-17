sap.ui.define([
    "zmtrdeputationin/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "zmtrdeputationin/model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/library"
],
    /**     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (BaseController, JSONModel, MessageToast, MessageBox, formatter, Filter, FilterOperator, Dialog, Label, TextArea, Button, MobileLibrary) {
        "use strict";

        return BaseController.extend("zmtrdeputationin.controller.Deputation", {
            formatter: formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('Deputation').attachPatternMatched(this._onObjectMatched, this);

            },
            _onObjectMatched: function () {
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("id_BtnSubmit").setVisible(false);
                    return;
                }
                var oBtn = true;
                var HistoryModel = new JSONModel([]);
                this.getView().setModel(HistoryModel, "HistoryModel");

                var oModel = new JSONModel([]);
                this.getView().setModel(oModel, "oDeputaionHModel");
                var oItemModel = new JSONModel([]);
                this.getView().setModel(oItemModel, "oItemModel");
                var oLocalModel = new JSONModel({
                    "TA": [
                        {
                            "key": "Applicable - With TA/DA",
                            "text": "Applicable - With TA/DA"
                        },
                        {
                            "key": "Not Applicable - Without TA/DA",
                            "text": "Not Applicable - Without TA/DA"
                        }
                    ]
                });
                this.getView().setModel(oLocalModel, "oLocalModel");
                this.getView().getModel("oLocalModel").setProperty("/Btn", oBtn);
                var oLocalNewModel = new JSONModel({
                    "RequestType": [
                        {
                            "key": "ND",
                            "text": "New Deputation"
                        },
                        {
                            "key": "DE",
                            "text": "Deputation Extension"
                        },
                        {
                            "key": "DR",
                            "text": "Deputation Reduction"
                        }
                    ]
                });
                this.getView().setModel(oLocalNewModel, "oLocalNewModel");

                this._fnAPICall("");

            },
            _fnAPICall: function (sParam) {
                var sPernr;
                if (sap.ushell) {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    sPernr = fnGetuser.substring(2, 7);
                    //  sPernr = "21569";
                    // sPernr = "23780";
                    // sPernr = "28332";
                    //sPernr = "15440";
                } else {
                    //sPernr = "00022924";
                }
                if (sParam !== "") {
                    sPernr = sParam;

                }

                this.getView().setBusy(true);
                this.getOwnerComponent().getModel().read("/HeaderSet(Pernr='" + sPernr + "')", {
                    success: function (oData, response) {
                        this.getView().setBusy(false);
                        if (oData.Error.length > 0) {
                            MessageBox.error(oData.Error);
                        }
                        // oData.refJoiningDate = new Date(JSON.parse(JSON.stringify(oData.JoiningDate)));
                        this.getView().getModel("oDeputaionHModel").setProperty("/", oData);

                        this.getView().getModel("oDeputaionHModel").refresh(true);

                    }.bind(this),
                    error: function (error, response) {
                        this.getView().setBusy(false);
                        this.getView().getModel("oLocalModel").setProperty("/Btn", false);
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

            onChangeReqId: function (oEvent) {
                var that = this;
                var oPreReqId = oEvent.getSource().getValue(),
                    oModel = this.getView().getModel("oItemModel"),
                    oNRefType = this.getView().byId("idRef").getSelectedKey(),
                    oPValue = this.getView().byId("idEmp_No").getValue();
                var oZdesignation = this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation");
                if (oPreReqId != "" && oNRefType != "" && oPValue != "") {
                    that.getView().setBusy(true);
                    that.getOwnerComponent().getModel().read("/REQ_TYPEVALSet(RequestType='" + encodeURIComponent(this._fnRefType(oNRefType)) + "',Pernr='" + oPValue + "',RefRequestId='" + oPreReqId + "')", {
                        success: function (oData, response) {
                            that.getView().setBusy(false);
                            if (!!oData) {
                                if (oNRefType === "DR") {
                                    oModel.setProperty("/ZdepuZoneName", oData.ZdepuZoneName);
                                    oModel.setProperty("/ZdeputedBranchName", oData.ZdeputedBranchName);
                                    oModel.setProperty("/ZdepuStartDt", oData.ZdepuStartDt);
                                    oModel.setProperty("/zdepuounitname", oData.ZdepuOunitName);
                                    that.getView().byId('idDZone').setEnabled(false);
                                    that.getView().byId('idBranch').setEnabled(false);
                                    that.getView().byId('idDepartment').setEnabled(false);
                                    that.getView().byId('idFDate').setEnabled(false);




                                }
                                else if (oNRefType === "DE") {
                                    that.getView().byId('idDZone').setEnabled(false);
                                    that.getView().byId('idBranch').setEnabled(false);
                                    that.getView().byId('idDepartment').setEnabled(false);
                                    oModel.setProperty("/ZdepuZoneName", oData.ZdepuZoneName);
                                    oModel.setProperty("/ZdeputedBranchName", oData.ZdeputedBranchName);
                                    oModel.setProperty("/zdepuounitname", oData.ZdepuOunitName);
                                    that.getView().byId('idFDate').setEnabled(true);



                                }
                                else if (oNRefType === "ND" && oZdesignation === 'HO ADMIN') {
                                    that.getView().byId('idDZone').setEnabled(true);
                                    that.getView().byId('idBranch').setEnabled(true);
                                    that.getView().byId('idDepartment').setEnabled(true);
                                    that.getView().byId('idFDate').setEnabled(true);


                                }


                            }

                        }.bind(this),
                        error: function (error, response) {
                            that.getView().setBusy(false);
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

                } else {
                    MessageBox.error("Please enter the Emp No and Request Type and Previous Request Number ");
                    return false;
                }
            },
            onTextAreaChange: function (oEvent) {
                var oReason = oEvent.getSource().getValue();
                if (oReason.length > 50) {
                    oReason = oReason.slice(0, 50);
                    oEvent.getSource().setValue(oReason);
                }
            },
            State: function (sValue) {
                if (sValue === "P") {
                    return "Success";
                }
                else {
                    return "Error";
                }
            },

            onStatus: function (oVal) {
                if (oVal === 'P') {
                    return "Order Released";
                } else if (oVal === 'R') {
                    return "Rejected";
                } else if (oVal === 'A') {
                    return "Accepted";
                } else {
                    return "Cancelled";

                }
            },

            _fnDisplayOtherPernr: function (otherUser) {
                this._fnAPICall(otherUser);
            },

            onPressSelfUser: function () {
                this._fnAPICall("");
            },
            onDateChange: function (oEvent) {
                var oValidDate = oEvent.getParameter('valid');
                if (!oValidDate) {
                    oEvent.getSource().setValueState("Error");
                    oEvent.getSource().setValueStateText(" date should be filled in format DD/MM/YYYY");
                } else {
                    oEvent.getSource().setValueState("None");
                }
            },
            onChangeTA: function (oEvent) {
                var oTA = oEvent.getSource().getSelectedKey();
            },
            onChangeType: function (oEvent) {
                var oRefType = oEvent.getSource().getSelectedKey();
                this.getView().byId("idoReq").setValue('');

                if (oRefType === "ND") {
                    this.getView().byId("idoldReq").setVisible(false);
                    this.getView().byId("idoReq").setVisible(false);

                } else {
                    this.getView().byId("idoldReq").setVisible(true);
                    this.getView().byId("idoReq").setVisible(true);

                }
            },

            onpernrChange: function () {
                var oValue = this.getView().byId("idEmp_No").getValue(),
                    oZone = this.getView().getModel("oDeputaionHModel").getProperty("/Zzone");
                this.getView().setBusy(true);
                // "ZdepuEndDt":new Date(new Date().setHours(5,30,0)),
                this.getOwnerComponent().getModel().read("/EMP_HeaderSet(Pernr='" + oValue + "')", {
                    //this.getOwnerComponent().getModel().read(sKey, {
                    success: function (oData, response) {
                        this.getView().setBusy(false);
                        if (!!oData) {
                            // if (this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation") === "STAFF OFFICER" || this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation") === "DZM" || this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation") === "ZM" ) {
                            if (this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation") != "HO ADMIN") {
                                oData.ZdepuZoneName = oZone;
                                if (oZone.indexOf("(") !== -1) {
                                    oData.ZdepuZoneCode = oZone.split("(")[1].slice(0, -1);
                                }
                            }
                            this.getView().getModel("oItemModel").setProperty("/", oData);
                        }
                        this.getView().getModel("oItemModel").refresh(true);

                    }.bind(this),
                    error: function (error, response) {
                        this.getView().setBusy(false);
                        this.getView().getModel("oLocalModel").setProperty("/Btn", false);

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
            onDateChange: function (oEvent) {
                var oDateF = this.getView().byId("idFDate").getDateValue();
                var oDateT = this.getView().byId("idTDate").getDateValue();
                if (oDateF !== null && oDateT !== null) {
                    if (oDateF.getTime() > oDateT.getTime()) {
                        oEvent.getSource().setValueState("Error");
                        oEvent.getSource().setValueStateText("From Date should not be greater than To Date");
                    } else {
                        this.getView().byId("idTDate").setValueState("None");
                        this.getView().byId("idFDate").setValueState("None");

                    }
                }
            },
            _fnValidattion: function () {
                var oMes = "",
                    oToDate = this.getView().byId("idTDate"),
                    oDaTaValue = this.getView().byId('idTA').getSelectedKey(),
                    oRefTypeKey = this.getView().byId('idRef').getSelectedKey(),
                    oDepZone = this.getView().byId("idDZone"),
                    oDepBranch = this.getView().byId("idBranch"),
                    oDepDeprt = this.getView().byId("idDepartment"),
                    oDepReason = this.getView().byId("idTextBox"),
                    oEmpPrnr = this.getView().byId("idEmp_No"),
                    oRefId = this.getView().byId("idoReq").getValue(),
                    oFromDate = this.getView().byId("idFDate");

                // oReason = this.getView().byId("idReason");
                if (oRefTypeKey === "") {
                    oMes = oMes + "Request Type is Mandatory" + "\n";

                }
                if (oRefTypeKey != "ND" && oRefId === "") {
                    oMes = oMes + "Previous RequestId is Mandatory" + "\n";
                }
                if (oEmpPrnr.getValue() === "") {
                    oMes = oMes + "Employee No is Mandatory" + "\n";
                }

                if (oFromDate.getDateValue() === null) {
                    oMes = oMes + "Deputation From date is Mandatory" + "\n";
                }
                if (oFromDate.getValueState() === "Error") {
                    oMes = oMes + "Deputation From Date should not be greater than To Date" + "\n";
                }
                if (oToDate.getDateValue() === null) {
                    oMes = oMes + "Deputation To date is Mandatory" + "\n";
                }
                if (oToDate.getValueState() === "Error") {
                    oMes = oMes + "Deputation From Date should not be greater than Deputation To Date" + "\n";
                }
                if (oDepZone.getValue() === "") {
                    oMes = oMes + "Deputation Zone is Mandatory" + "\n";
                }
                if (oDepBranch.getValue() === "") {
                    oMes = oMes + "Deputation Branch is Mandatory" + "\n";
                }
                if (oDepDeprt.getValue() === "") {
                    oMes = oMes + "Deputation Departmant is Mandatory" + "\n";
                }

                // if (oDaTaValue === "") {
                //     oMes = oMes + "TA/DA is Mandatory" + "\n";
                // }



                return oMes;
            },

            onPressZone: function () {
                var Zcode = this.getView().getModel("oItemModel").getProperty("/ZdepuZoneCode");
                this.getView().setBusy(true);
                this.getOwnerComponent().getModel().read("/ZONE_F4HelpSet(ZONE_CODE='" + Zcode + "')", {
                    success: function (oData, response) {
                        this.getView().setBusy(false);
                        // oData.refJoiningDate = new Date(JSON.parse(JSON.stringify(oData.JoiningDate)));
                        this.getView().getModel("oItemModel").setProperty("/", oData);

                        this.getView().getModel("oItemModel").refresh(true);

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
                this._oValueHelpDialog = sap.ui.xmlfragment("idzoneCode",
                    "zmtrdeputationin.Fragment.ZoneCode",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialog);
                this.oValue = oEvent.getSource();
                this._oValueHelpDialog.open();
                this._oValueHelpDialog.setModel(this.joboValueHelpModel);
                this.Inputjob1 = this.getView().byId("idDZone");

            },

            onPressRelease: function () {
                var that = this;
                var oValid = this._fnValidattion();
                if (oValid !== "") {
                    MessageBox.error(oValid);
                    return false;
                }

                // var oFDate =this.getView().byId("idFDate").getValue();
                // var oTDate =this.getView().byId("idTDate").getValue();
                var oDTA = this.getView().byId('idTA').getSelectedKey();
                var oModel = this.getView().getModel("oItemModel");
                var oPayload = oModel.getProperty("/");
                var oDatTime1 = new Date();
                var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "yyyyMMddHHmmss",
                });
                var oDatTime = oFormatDate.format(oDatTime1);
                var sprnr = formatter.removeLeadingZeros(oModel.getProperty("/Pernr"));
                var sPernr = JSON.parse(JSON.stringify(oModel.getProperty("/Pernr")));
                var oRefType = this.getView().byId("idRef").getSelectedKey();
                if (oRefType === "ND") {
                    oPayload.RequestType = "New Deputation"
                } else if (oRefType === "DR") {
                    oPayload.RequestType = "Deputation Reduction"

                } else {
                    oPayload.RequestType = "Deputation Extension"
                }
                var sOrderNo = "INT" + oDatTime + sprnr;
                oPayload.Zdesignation = JSON.parse(JSON.stringify(this.getView().getModel("oDeputaionHModel").getProperty("/Zdesignation")));
                oPayload.ZdepuOrderIssueDt = new Date();
                oPayload.RequestId = sOrderNo;

                //oPayload.Zrequestor=JSON.parse(JSON.stringify(this.getView().getModel("oDeputaionHModel").getProperty("/Pernr")));
                var oPrnr = this.getView().getModel("oDeputaionHModel").getProperty("/Pernr");
                sap.ui.core.BusyIndicator.show(true);
                this.getOwnerComponent().getModel().create("/EMP_HeaderSet", oPayload, {
                    success: function (oData) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageBox.success(
                            "Email Notification for Deputation has been sent", {
                            title: "Success",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    that._fnPressCancel();
                                }
                            }
                        });

                    },
                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                        var oMes = "Something went wrong while submiting the Data,Please try again";
                        // that._fnHide();
                        if (!!oError.response) {
                            if (!!oError.response.body) {
                                oMes = JSON.parse(oError.response.body).error.message.value;
                            }
                        }
                        if (!!oError.responseText) {
                            oMes = JSON.parse(oError.responseText).error.message.value;
                        }
                        MessageBox.error(oMes);
                    }

                });
            },
            // for F4
            // onValueHelpWithSuggestionsRequestedPF: function (oEvent) {
            //     this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            //     this._oValueHelpDialogEmp = sap.ui.xmlfragment("EmpNoFrag",
            //         "zdeputationintra.Fragment.valueHelpEmpNo",
            //         this
            //     );
            //     this.getView().addDependent(this._oValueHelpDialogEmp);

            //     this.EmpInput = oEvent.getSource();
            //     this._oValueHelpDialogEmp.open();
            //     this.EmpCode = this.getView().byId("idEmp_No").getValue();
            //     sap.ui.core.Fragment.byId("EmpNoFrag", "idPf").setValue(this.EmpCode);
            //     if (this.EmpCode === "") {
            //         this.EmpCode = "*";
            //     }
            //     var uri = "(p_pernr='" + this.EmpCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            //     this._oValueHelpDialogEmp.setModel(this.oValueHelpModel);
            //     sap.ui.core.Fragment.byId("EmpNoFrag", "id_table").bindItems({
            //         path: '/ZCDS_C_HR_PERNR_F4' + uri,
            //         template: sap.ui.core.Fragment.byId("EmpNoFrag", "template1").clone(),
            //         templateShareable: false,

            //     });

            // },

            /**
             * Event triggered on Search is utilized in F4 help
             * @param {*} oEvent 
             */
            onSearch: function (oEvent) {
                // var sValue = oEvent.getParameter("value");
                var sValue = oEvent.mParameters.query;
                this.EmpCode = sValue;
                if (this.EmpCode === "") {
                    this.EmpCode = "*";
                }
                var uri = "(p_pernr='" + this.EmpCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialogEmp.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpNoFrag", "id_table").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpNoFrag", "template1").clone(),
                    templateShareable: false,

                });

            },

            /**
             * Event triggered on cancel/close of F4 Dialog is pressed
             */
            fnOnCancel: function () {
                this._oValueHelpDialogEmp.destroy();
                this.EmpCode = "*";
                this.branch = "N";
                this.zone = "N";
            },

            /**
             * Event triggered on "OK" button of f4 help dialog is pressed
             * @param {*} oEvent 
             */
            onPressConfirm: function (oEvent) {
                this.getView().byId("idEmp_No").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
                sap.ui.core.Fragment.byId("EmpNoFrag", "idPf").setValue("");
                this._oValueHelpDialogEmp.destroy();
                this.onpernrChange();
            },

            /**
             * Event triggered on Branch checkbox is selected
             */
            fnSelectCheckBox: function () {
                var oSelected = sap.ui.core.Fragment.byId("EmpNoFrag", "idBranchch").getSelected();
                if (oSelected === true) {
                    this.branch = "Y";
                } else {
                    this.branch = "N"
                }

                var uri = "(p_pernr='" + this.EmpCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialogEmp.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpNoFrag", "id_table").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpNoFrag", "template1").clone(),
                    templateShareable: false,

                });
            },

            /**
             * Event triggered on Zone checkbox is selected
             */
            fnSelectCheckBoxzone: function () {
                var oSelected = sap.ui.core.Fragment.byId("EmpNoFrag", "idZonech").getSelected();
                if (oSelected === true) {
                    this.zone = "Y";
                } else {
                    this.zone = "N"
                }

                var uri = "(p_pernr='" + this.EmpCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialogEmp.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpNoFrag", "id_table").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpNoFrag", "template1").clone(),
                    templateShareable: false,

                });
            },

            //F4 for Branch
            onF4Search: function (oEvt, sKey) {
                var oField, oSearch, oZone, oBranch, oDepartment, sTitle,
                    oModel = this.getView().getModel("oItemModel");
                this.F4Key = sKey;
                this.getView().getModel("oLocalModel").setProperty("/okey", sKey);

                if (this.F4Key === "Z") {
                    oField = "Z";
                    oSearch = oModel.getProperty("/ZdepuZoneCode");
                    oBranch = "";
                    oDepartment = "";
                    oZone = "";
                    sTitle = "Employee Zone";
                } else if (this.F4Key === "B") {
                    oField = "B";
                    oSearch = oModel.getProperty("/ZdeputedBranchCode")
                    oZone = oModel.getProperty("/ZdepuZoneCode");
                    oBranch = "";
                    oDepartment = "";
                    sTitle = "Employee Branch";
                } else if (this.F4Key === "D") {
                    oField = "D";
                    oSearch = oModel.getProperty("/Zdepuorgunit") || "";
                    oZone = oModel.getProperty("/ZdepuZoneCode");
                    oBranch = oModel.getProperty("/ZdeputedBranchCode");
                    oDepartment = "";
                    sTitle = "Employee Department";
                } else {
                    oField = "";
                    oSearch = "";
                }
                this._oValueHelpDialogF4Help = sap.ui.xmlfragment("EmpZoneFrag",
                    "zmtrdeputationin.Fragment.EmpF4Help",
                    this
                );

                this.getView().addDependent(this._oValueHelpDialogF4Help);
                var oUrlParams = {
                    "Field": oField,
                    "Search": "",
                    "Zone": oZone,
                    "Flag": "",
                    "Department": oDepartment,
                    "Branch": oBranch
                };

                var oModel = this.getOwnerComponent().getModel();
                //alert(oUrlParams);
                oModel.callFunction("/Valuehelp", {
                    method: "GET",
                    urlParameters: oUrlParams,
                    success: function (oData) {
                        var oModel = new JSONModel();
                        if (oData.results.length > 0) {
                            oModel.setSizeLimit(oData.results.length);
                            oModel.setProperty("/", oData.results);
                        }
                        this.getView().setModel(oModel, "GlobalF4HelpModel");
                        sap.ui.core.Fragment.byId("EmpZoneFrag", "F4DialogID").setTitle(sTitle);
                        sap.ui.core.Fragment.byId("EmpZoneFrag", "idF4Search").setValue(oSearch);
                        this._oValueHelpDialogF4Help.open();
                    }.bind(this),
                    error: function (oError) {

                    }.bind(this)
                });
            },

            onZoneSearch: function (oEvent) {
                // var sValue = oEvent.getParameter("value");
                var sValue = oEvent.mParameters.query;

                var oField, oSearch;
                // new change Start
                var oValue = oEvent.getParameters().newValue.trim();
                var that = this;
                var aFilter = [];
                var orFilter = [];
                orFilter.push(new sap.ui.model.Filter("CODE", sap.ui.model.FilterOperator.Contains, oValue));
                orFilter.push(new sap.ui.model.Filter("TEXT", sap.ui.model.FilterOperator.Contains, oValue));
                //orFilter.push(new sap.ui.model.Filter("RequestedDate", sap.ui.model.FilterOperator.Contains, sValue));
                //  orFilter.push(new sap.ui.model.Filter("AllowType", sap.ui.model.FilterOperator.Contains, sValue));
                aFilter.push(new sap.ui.model.Filter(orFilter, false));
                // this.getView().byId("idApprTable").getBinding("rows").filter(aFilter);
                var oBindings = sap.ui.core.Fragment.byId("EmpZoneFrag", 'id_ZoneTable').getBinding("items").filter(aFilter);
                //  var oBindings= sap.ui.core.Fragment.byId("EmpNumFrag", 'id_EmpTable').getBinding("items");
                oBindings.filter(aFilter);


                // new chnage End
                if (this.F4Key === "Z") {
                    oField = "Z";
                    oSearch = sValue;
                    //sap.ui.core.Fragment.byId("EmpZoneFrag", "idZoneSearch").setValue(oSearch);


                } else if (this.F4Key === "B") {
                    oField = "B";
                    oSearch = sValue;
                } else if (this.F4Key === "D") {
                    oField = "D";
                    oSearch = sValue;
                } else {
                    oField = "";
                    oSearch = "";
                }
                var oUrlParams = {
                    "Field": oField,
                    "Search": oSearch,
                    "Zone": "",
                    "Flag": "",
                    "Department": "",
                    "Branch": ""
                };

                var oModel = this.getOwnerComponent().getModel();
                //alert(oUrlParams);
                oModel.callFunction("/Valuehelp", {
                    method: "GET",
                    urlParameters: oUrlParams,
                    success: function (oData) {
                        var oModel = new JSONModel();
                        if (oData.results.length > 0) {
                            oModel.setSizeLimit(oData.results.length);
                            oModel.setProperty("/", oData.results);
                        }
                        this.getView().setModel(oModel, "GlobalF4HelpModel");
                    }.bind(this),
                    error: function (oError) {

                    }.bind(this)
                });
            },

            onPressConfirmF4: function (oEvt) {
                var sObj = oEvt.getSource().getBindingContext("GlobalF4HelpModel").getObject(),
                    oModel = this.getView().getModel("oItemModel");
                switch (this.F4Key) {
                    case 'Z':
                        oModel.setProperty("/ZdepuZoneCode", sObj.CODE);
                        oModel.setProperty("/ZdepuZoneName", sObj.TEXT + "(" + sObj.CODE + ")");
                        oModel.setProperty("/ZdeputedBranchCode", "");
                        oModel.setProperty("/ZdeputedBranchName", "");
                        oModel.setProperty("/Zdepuorgunit", "");
                        oModel.setProperty("/zdepuounitname", "");
                        break;
                    case 'B':
                        oModel.setProperty("/ZdeputedBranchCode", sObj.CODE);
                        oModel.setProperty("/ZdeputedBranchName", sObj.TEXT + "(" + sObj.CODE + ")");
                        oModel.setProperty("/Zdepuorgunit", "");
                        oModel.setProperty("/zdepuounitname", "");
                        break;
                    case 'D':
                        oModel.setProperty("/Zdepuorgunit", sObj.CODE);
                        oModel.setProperty("/zdepuounitname", sObj.TEXT + "(" + sObj.CODE + ")");
                        break;
                }
                oModel.refresh(true);
                this.fnOnF4Cancel();
            },

            fnOnF4Cancel: function () {
                this.F4Key = "";
                this._oValueHelpDialogF4Help.destroy();
            },

            _fnPressCancel: function () {
                this.getView().getModel("oItemModel").setProperty("/", this.getView().getModel("EmpData").getProperty("/"));

            },
            onValueHelpWithSuggestionsRequestedPF: function (oEvent) {
                var oPernr = this.getView().getModel("oDeputaionHModel").getProperty("/Pernr");
                var oField = "P";
                var oSearch = "";
                this._oValueHelpDialogF4HelpEMp = sap.ui.xmlfragment("EmpNumFrag",
                    "zmtrdeputationin.Fragment.valueHelpEmpNo",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialogF4HelpEMp);
                var oUrlParams = {
                    "Field": oField,
                    "Search": oSearch,
                    "Pernr": ""
                };
                // this._oValueHelpDialogF4HelpEMp.open();

                var oModel = this.getOwnerComponent().getModel();
                this.getView().setBusy(true);
                oModel.callFunction("/PernrValueHelp", {
                    method: "GET",
                    urlParameters: oUrlParams,
                    success: function (oData) {
                        this.getView().setBusy(false);
                        var oModel = new JSONModel();
                        if (oData.results.length > 0) {
                            oModel.setSizeLimit(oData.results.length);
                            oModel.setProperty("/", oData.results);
                        }
                        this.getView().setModel(oModel, "GlobalF4HelpEModel");
                        sap.ui.core.Fragment.byId("EmpNumFrag", "idF4EmpSearchBar").setValue(oSearch);
                        this._oValueHelpDialogF4HelpEMp.open();
                    }.bind(this),
                    error: function (oError) {

                    }.bind(this)
                });

            },
            onEmpSearch: function (oEvent) {
                // var sValue = oEvent.getParameter("value");
                var sValue = oEvent.mParameters.query;
                var oField, oSearch,
                    oPernr = this.getView().getModel("oDeputaionHModel").getProperty("/Pernr");
                oField = "P";
                oSearch = "sValue";

                var oUrlParams = {
                    "Field": oField,
                    "Search": oSearch,
                    "Pernr": oPernr
                };

                var oModel = this.getOwnerComponent().getModel();
                this.getView().setBusy(true);
                oModel.callFunction("/PernrValueHelp", {
                    method: "GET",
                    urlParameters: oUrlParams,
                    success: function (oData) {
                        this.getView().setBusy(false);
                        var oModel = new JSONModel();
                        if (oData.results.length > 0) {
                            oModel.setSizeLimit(oData.results.length);
                            oModel.setProperty("/", oData.results);
                        }
                        this.getView().setModel(oModel, "GlobalF4HelpEModel");
                    }.bind(this),
                    error: function (oError) {
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            },

            onPressConfirmF4Emp: function (oEvt) {
                var sObj = oEvt.getSource().getBindingContext("GlobalF4HelpEModel").getObject();
                // oModel = this.getView().getModel("oItemModel");
                this.getView().byId("idEmp_No").setValue(sObj.PCODE);
                this.onpernrChange();

                this.fnEmpF4Cancel();
            },

            fnEmpF4Cancel: function () {
                this._oValueHelpDialogF4HelpEMp.destroy();

            },
            onLiveSearchTable: function (oEvent) {
                var that = this;
                var oTableModel = this.getView().getModel("GlobalF4HelpEModel");
                var aFilter = [];
                var orFilter = [];
                var sValue = oEvent.getParameters().newValue.trim();
                orFilter.push(new sap.ui.model.Filter("PCODE", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("PTEXT", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("BTEXT", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZTEXT", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("CTEXT", sap.ui.model.FilterOperator.Contains, sValue));
                aFilter.push(new sap.ui.model.Filter(orFilter, false));
                var oBindings = sap.ui.core.Fragment.byId("EmpNumFrag", 'id_EmpTable').getBinding("items");
                oBindings.filter(aFilter);
            },

            // for history
            _fnUnSelect: function () {
                this.getView().byId("idClaimHistoryTable").removeSelections(true);
            },

            onChangeSection: function (oEvent) {
                var sPernr;
                // if (sap.ushell) {
                //    //var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                //    // sPernr = fnGetuser.substring(2, 7);
                //     //sPernr = "36184";
                //    sPernr = "28332";
                // } else {
                //     //sPernr = "00022924";
                // }


                sPernr = this.getView().getModel("oDeputaionHModel").getProperty("/Pernr");
                // var sPernr=this.getView().byId("idEmp_No").getValue();
                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionHistory") === true) {

                    //table radio button clear
                    var oRows = this.getView().byId("idClaimHistoryTable").getRows();
                    if (oRows.length > 0) {
                        oRows.forEach(function (ele) {
                            ele.getCells()[0].setSelected(false);
                        });
                    }
                    this.getView().setBusy(true);

                    var filters = [];
                    filters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                    this.getOwnerComponent().getModel().read("/HistorySet", {
                        filters: filters,
                        success: function (oData, response) {
                            this.getView().setBusy(false);
                            if (oData.results.length > 0) {
                                oData.results.forEach(function (ele) {
                                    ele.EndDateEditable = false;
                                    ele.EndDateState = "None";
                                    ele.EndDateClone = ele.ZdepuEndDt;
                                });

                            }
                            this.getView().getModel("HistoryModel").setProperty("/", oData.results);
                            //  this.getView().getModel("AttachModel").setData(oData.results);
                            this.getView().getModel("HistoryModel").refresh(true);

                        }.bind(this),
                        error: function (error, response) {
                            this.getView().setBusy(false);
                            this.getView().getModel("HistoryModel").setProperty("/", []);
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
                    this.getView().byId("idBtnCancel").setVisible(true);
                    this.getView().byId("id_BtnSubmit").setVisible(false);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                } else {
                    this.getView().byId("idBtnCancel").setVisible(false);
                    this.getView().byId("id_BtnSubmit").setVisible(true);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    // this.getView().byId("idClaimHistoryTable").removeSelections(true); //uncomment when m table using

                    this.getView().byId("idBtnCancel").setEnabled(false);

                }
            },

            onHistoryTableSelChange: function (oEvt) {
                var oSelected = oEvt.getParameter("selected"),
                    oHistoryData = this.getView().getModel("HistoryModel").getProperty("/"),
                    oSelectedItem = oEvt.getSource().getSelectedItem().getBindingContext("HistoryModel").getObject();
                this.getView().byId("idBtnCancel").setEnabled(true);
                this.getView().byId("idBtnSubmit").setEnabled(true);

                oHistoryData.forEach(function (ele) {
                    if (oSelected) {
                        if (oSelectedItem.RequestId === ele.RequestId) {
                            // ele.EndDateEditable = true;
                        } else {
                            // ele.EndDateEditable = false;
                            ele.ZdepuEndDt = ele.EndDateClone;
                            ele.EndDateState = "None";
                        }
                    } else {
                        // ele.EndDateEditable = false;
                        ele.ZdepuEndDt = ele.EndDateClone;
                        ele.EndDateState = "None";

                    }

                });

                this.getView().getModel("HistoryModel").refresh(true);
            },

            onHEndDateChange: function (oEvt) {
                if (oEvt.getParameter('valid')) {
                    oEvt.getSource().setValueState("None");
                } else {
                    oEvt.getSource().setValueState("Error");
                }
            },

            onHistorySubmit: function (approvetxt) {
                var that = this, oTableObj,
                    oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
                // var EmpData=this.getView().getModel("oItemModel").getProperty("/");
                var oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
                oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();

                var oPayload = {
                    "RequestId": oTableObj.RequestId,
                    "Zflag": "U",
                    "Zcomment": approvetxt,
                    "ZdepuEndDt": oTableObj.ZdepuEndDt
                };
                var Reqid = oTableObj.RequestId;
                var zFlag = "U";
                // EmpData.RequestId=oTableObj.RequestId;
                var zComment = approvetxt;
                var zDepuEndDt = oTableObj.ZdepuEndDt;
                var sKey = that.getOwnerComponent().getModel().createKey("/EMP_HeaderupdSet", {
                    "RequestId": oTableObj.RequestId,
                    "ZdepuEndDt": oTableObj.ZdepuEndDt,
                    "Zflag": "U",
                    "Zcomment": approvetxt
                });

                sap.ui.core.BusyIndicator.show(true);
                that.getOwnerComponent().getModel().update(sKey, oPayload, {
                    success: function (oData) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageBox.success(
                            "End Date successfully Updated ", {
                            title: "Success",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    that.getView().byId("idClaimHistoryTable").removeSelections(true);
                                    that.getView().byId("ObjectPageLayout").fireNavigate();
                                }
                            }
                        });

                    },
                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                        var oMes = "Something went wrong while submiting the Data,Please try again";
                        // that._fnHide();
                        if (!!oError.response) {
                            if (!!oError.response.body) {
                                oMes = JSON.parse(oError.response.body).error.message.value;
                            }
                        }
                        if (!!oError.responseText) {
                            oMes = JSON.parse(oError.responseText).error.message.value;
                        }
                        MessageBox.error(oMes);
                    }

                });



            },

            onPress: function (oEvent) {

                var oSelectedItem = oEvent.getSource().getBindingContext("HistoryModel").getObject();
                this.oHRequestId = oSelectedItem.RequestId;
                this.oHEndDate = oSelectedItem.ZdepuEndDt;
                this.getView().byId("idBtnCancel").setEnabled(true);

            },

            onSubmitHistory: function (oEvt, skey) {
                var self = this;
                // var oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
                // var oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();
                var oView = self.getView();
                //     if(skey==='U'){
                //     if(oTableObj.ZdepuEndDt === oTableObj.EndDateClone || oTableObj.EndDateState === "Error"){
                //         MessageBox.error("End date should be corrected/Change to Submit");
                //         return false;
                //     }
                // }
                this.getView().byId("idBtnCancel").setEnabled(false);

                var oDialog = new Dialog({
                    title: 'Comments',
                    type: 'Message',
                    content: [
                        new Label({
                            text: 'Comments',
                            labelFor: 'approveDialogTextarea'
                        }),
                        new TextArea('approveDialogTextarea', {
                            width: '100%',
                            placeholder: 'Add note',
                            maxLength: 30,
                            showExceededText: true
                        })
                    ],
                    beginButton: new Button({
                        type: MobileLibrary.ButtonType.Accept,
                        text: 'OK',
                        press: function () {
                            self._sAprComments = sap.ui.getCore().byId('approveDialogTextarea').getValue();

                            if (self._sAprComments.trim() === "") {
                                sap.ui.getCore().byId('approveDialogTextarea').setValueState("Error");
                            } else {
                                sap.ui.getCore().byId('approveDialogTextarea').setValueState("None");
                                oDialog.close();
                                if (skey === "U") {
                                    self.onHistorySubmit(self._sAprComments);
                                } else if (skey === "C") {
                                    self.onHistoryCancel(self._sAprComments);
                                }


                            }
                        }
                    }),
                    endButton: new Button({
                        text: 'Cancel',
                        press: function () {
                            oDialog.close();
                        }
                    }),
                    afterClose: function () {
                        oDialog.destroy();
                    }
                });

                oDialog.open();
            },
            onHistoryCancel: function (approvetxt) {
                var that = this, oTableObj;
                // oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
                // var oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
                //  oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();

                var oPayload = {
                    "RequestId": this.oHRequestId,
                    "Zflag": "C",
                    "Zcomment": approvetxt,
                    //   "ZdepuEndDt":this.oHEndDate
                    "ZdepuEndDt": new Date()

                };

                var Reqid = this.oHRequestId;
                var zFlag = "C";
                // EmpData.RequestId=oTableObj.RequestId;
                var zComment = approvetxt;
                var zDepuEndDt = "";
                sap.ui.core.BusyIndicator.show(true);

                var sKey = this.getOwnerComponent().getModel().createKey("/EMP_HeaderupdSet", {
                    "RequestId": this.oHRequestId,
                    "ZdepuEndDt": new Date(),
                    "Zflag": "C",
                    "Zcomment": approvetxt
                });
                that.getOwnerComponent().getModel().update(sKey, oPayload, {
                    success: function (oData) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageBox.success(
                            "Request Cancelled", {
                            title: "Success",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    // that._fnUnSelect();
                                    //that._fnHistoryRefresh();
                                    //that.getView().byId("idClaimHistoryTable").removeSelections(true);
                                    that.getView().byId("ObjectPageLayout").fireNavigate();

                                }
                            }
                        });
                        //this.getView().byId("idClaimHistoryTable").removeSelections(true);

                    },
                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                        var oMes = "Something went wrong while submiting the Data,Please try again";
                        // that._fnHide();
                        if (!!oError.response) {
                            if (!!oError.response.body) {
                                oMes = JSON.parse(oError.response.body).error.message.value;
                            }
                        }
                        if (!!oError.responseText) {
                            oMes = JSON.parse(oError.responseText).error.message.value;
                        }
                        MessageBox.error(oMes);
                    }

                });
            },
            onSearchTable: function (oEvent) {
                var that = this;
                var aFilter = [];
                var orFilter = [];
                var sValue = oEvent.getParameters().newValue.trim();
                orFilter.push(new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("RequestType", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("RefRequestId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Ename", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zzone_text", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zbranch_text", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZdepuZoneName", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZdeputedBranchName", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("zdepuounitname", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("zreqStatus", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Zcomment", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZdepuStartDt", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZdepuEndDt", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ZdepuOrderIssueDt", sap.ui.model.FilterOperator.Contains, sValue));


                aFilter.push(new sap.ui.model.Filter(orFilter, false));
                this.getView().byId("idClaimHistoryTable").getBinding("rows").filter(aFilter);
            },



            //for m Table

            // onSubmitHistory:function(oEvt,skey){
            //     debugger;
            //     var self = this;
            //     var oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
            //     var oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();
            //     var oView = self.getView();
            //     if(skey==='U'){
            //     if(oTableObj.ZdepuEndDt === oTableObj.EndDateClone || oTableObj.EndDateState === "Error"){
            //         MessageBox.error("End date should be corrected/Change to Submit");
            //         return false;
            //     }
            // }
            //     var oDialog = new Dialog({
            //         title: 'Comments',
            //         type: 'Message',
            //         content: [
            //             new Label({
            //                 text: 'Comments',
            //                 labelFor: 'approveDialogTextarea'
            //             }),
            //             new TextArea('approveDialogTextarea', {
            //                 width: '100%',
            //                 placeholder: 'Add note',
            //                 maxLength: 30,
            //                 showExceededText: true
            //            })
            //         ],
            //         beginButton: new Button({
            //             type: MobileLibrary.ButtonType.Accept,
            //             text: 'OK',
            //             press: function () {
            //                 self._sAprComments = sap.ui.getCore().byId('approveDialogTextarea').getValue();

            //                 if (self._sAprComments.trim() === "") {
            //                     sap.ui.getCore().byId('approveDialogTextarea').setValueState("Error");
            //                 } else {
            //                     sap.ui.getCore().byId('approveDialogTextarea').setValueState("None");
            //                     oDialog.close();
            //                     if(skey==="U"){
            //                     self.onHistorySubmit(self._sAprComments);
            //                 }else if(skey==="C"){
            //                     self.onHistoryCancel(self._sAprComments);
            //                 }


            //                 }
            //             }
            //         }),
            //         endButton: new Button({
            //             text: 'Cancel',
            //             press: function () {
            //                 oDialog.close();
            //             }
            //         }),
            //         afterClose: function () {
            //             oDialog.destroy();
            //         }
            //     });

            //     oDialog.open();
            //   },


            //for M table

            //   onHistoryCancel:function(approvetxt){
            //       var that = this, oTableObj,
            //       oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
            //      // var EmpData=this.getView().getModel("oItemModel").getProperty("/");
            //       var oTableSelect = this.getView().byId("idClaimHistoryTable").getSelectedItem();
            //        oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();

            //     // if(oTableSelect === null){
            //     //     MessageBox.error("Please select the record to Submit");
            //     //     return false;
            //     // }

            //     // oTableObj = oTableSelect.getBindingContext("HistoryModel").getObject();
            //     // if(oTableObj.ZdepuEndDt === oTableObj.EndDateClone || oTableObj.EndDateState === "Error"){
            //     //     MessageBox.error("End date should be corrected/Change to Submit");
            //     //     return false;
            //     // }
            //     var oPayload={
            //         "RequestId":oTableObj.RequestId,
            //         "Zflag":"C",
            //         "Zcomment":approvetxt,
            //         "ZdepuEndDt":oTableObj.EndDateClone
            //     };

            //     var Reqid=oTableObj.RequestId;
            //     var zFlag="C";
            //    // EmpData.RequestId=oTableObj.RequestId;
            //     var zComment=approvetxt;
            //     var zDepuEndDt="";         
            //     sap.ui.core.BusyIndicator.show(true);
            //    //
            // //   var sKey =  that.getOwnerComponent().getModel().createKey("/EMP_Header_updateSet",{
            // //     "RequestId":oTableObj.RequestId,
            // //     "Zflag":"C",
            // //     "Zcomment":approvetxt
            // //    });
            //    var sKey = this.getOwnerComponent().getModel().createKey("/EMP_HeaderupdSet", {
            //     "RequestId":oTableObj.RequestId,
            //     "ZdepuEndDt":oTableObj.EndDateClone,       
            //     "Zflag":"C",
            //     "Zcomment":approvetxt
            //  });
            //  //"ZdepuEndDt":oTableObj.ZdepuEndDt,
            //    //"/EMP_Header_updateSet(RequestId='" + Reqid + "',Zflag='"+ zFlag +"',Zcomment='"+ zComment +"')"
            //     that.getOwnerComponent().getModel().update(sKey, oPayload,  {
            //         success: function (oData) {
            //            sap.ui.core.BusyIndicator.hide();
            //             sap.m.MessageBox.success(
            //                 "Request Cancelled", {
            //                 title: "Success",
            //                 actions: [sap.m.MessageBox.Action.OK],
            //                 onClose: function (oAction) {
            //                     if (oAction === "OK") {
            //                        // that._fnUnSelect();
            //                         //that._fnHistoryRefresh();
            //                         that.getView().byId("idClaimHistoryTable").removeSelections(true);
            //                         that.getView().byId("ObjectPageLayout").fireNavigate();

            //                     }
            //                 }
            //             });
            //             //this.getView().byId("idClaimHistoryTable").removeSelections(true);

            //         },
            //         error: function (oError) {
            //             sap.ui.core.BusyIndicator.hide();
            //             var oMes = "Something went wrong while submiting the Data,Please try again";
            //             // that._fnHide();
            //             if (!!oError.response) {
            //                 if (!!oError.response.body) {
            //                     oMes = JSON.parse(oError.response.body).error.message.value;
            //                 }
            //             }
            //             if (!!oError.responseText) {
            //                 oMes = JSON.parse(oError.responseText).error.message.value;
            //             }
            //             MessageBox.error(oMes);
            //         }

            //     });        
            //   }


        });
    });


