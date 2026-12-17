sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/MessageToast",
    "sap/m/UploadCollectionParameter",
    "sap/m/upload/Uploader",
    "sap/ui/core/library",
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, DateFormat, MessageBox, Dialog, Button, MessageToast, UploadCollectionParameter, Uploader,coreLibrary) {
        "use strict";

        var that, NomHeaderMDL, NomTableMDL, sPernr, sOthersPernr, Pernr, Subtype, BenefitType, total, oServiceModel, vFlag = true, HeaderPF1,ValueState;
        ValueState = coreLibrary.ValueState;
        return Controller.extend("zterminalreq.controller.Nomination", {
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('Nomination').attachPatternMatched(this._onObjectMatched, this);
            },

            _onObjectMatched: function (oEvent) {
                that = this;

                that.getView().byId("idExitFull").setVisible(false);

                branch: "N";
                zone: "N";


                that.getView().byId("idBenefitType").attachBrowserEvent("keydown", function (e) {
                    if (e.keyCode !== 13) {
                        e.preventDefault();
                    }
                });

                NomHeaderMDL = new JSONModel([]);
                this.getView().setModel(NomHeaderMDL, "NomHeaderMDL");

                NomTableMDL = new JSONModel([]);
                NomTableMDL.setData([{
                    "Name": "",
                    "Naddress": "",
                    "Relation": "",
                    "Share": "",
                    "Dob": "",
                    "Gaddress": "",
                    "Pernr": Pernr,
                    "Subtype": Subtype,
                    "BenefitType": BenefitType,
                }]);
                that.getView().setModel(NomTableMDL, "NomTableMDL");

                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel("NominationData");

                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7); 

                // sPernr = "16987";
                // sPernr = "32858";
                // sPernr = "16893";
                // sPernr = "20827";
                // sPernr = "32719";
                // sPernr = "32963";
                // sPernr = "33343";
                sOthersPernr = "";

                var aFilters = [];

                var oBackEndModel = this.getOwnerComponent().getModel("NominationData");
                sap.ui.core.BusyIndicator.show();

                aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                // Displaying Header details
                oBackEndModel.read("/EmpDetailsSet()", {
                    urlParameters: {
                        "$expand": "NomineeDetailsSet"
                    },
                    filters: aFilters,
                    success: (that._fGetHeaderSuccess),
                    error: (that._fBackEndInvocationError)
                });

                that.getView().getModel("oGlobalModel").setProperty("/Visible", false);
                that.getView().getModel("oGlobalModel").setProperty("/Editable", false);

                var maxDate = new Date();
                that.getView().getModel("oGlobalModel").setProperty("/maxDate", maxDate);

            },

            _fGetHeaderSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("NomHeaderMDL").setData(oData.results[0]);
                //Removing intial zeros from PF in Header 
                HeaderPF1 = that.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
                var HeaderPF = HeaderPF1.substring(3, 8);
                that.getView().getModel("NomHeaderMDL").setProperty("/Pernr", HeaderPF);
                var Joindate = new Date('2010', '03', '01');
                if (oData.results[0].JoiningDate >= Joindate) {
                    that.getView().byId("idPF").setEnabled(false);
                } else {
                    that.getView().byId("idPF").setEnabled(true);
                }
                if (oData.results[0].Persg == "R") {
                    that.getView().byId("idBOMServing").setEnabled(false);
                    that.getView().byId("idGratuity").setEnabled(false);
                    that.getView().byId("idPF").setEnabled(false);
                    that.getView().byId("idIBAServing").setEnabled(false);
                } else {
                    that.getView().byId("idBOMServing").setEnabled(true);
                    that.getView().byId("idGratuity").setEnabled(true);
                    that.getView().byId("idPF").setEnabled(true);
                    that.getView().byId("idIBAServing").setEnabled(true);
                }
                that.getView().getModel("oGlobalModel").setProperty("/Visible", false);
                that.getView().getModel("oGlobalModel").setProperty("/Editable", false);

                NomTableMDL = new JSONModel([]);
                NomTableMDL.setData([{
                    "Name": "",
                    "Naddress": "",
                    "Relation": "",
                    "Share": "",
                    "Dob": "",
                    "Gaddress": "",
                    "Pernr": Pernr,
                    "Subtype": Subtype,
                    "BenefitType": BenefitType,
                }]);
                that.getView().setModel(NomTableMDL, "NomTableMDL");

            },

            onChangeType: function (oEvent) {
                Pernr = this.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
                Subtype = this.getView().getModel("NomHeaderMDL").getProperty("/Subtype");
                BenefitType = this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType");



                var oBackEndModel = this.getOwnerComponent().getModel("NominationData");
                sap.ui.core.BusyIndicator.show();

                if (sOthersPernr !== "") {
                    //OtherPerrn case

                    var aFilters = [];
                    aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sOthersPernr));
                    aFilters.push(new sap.ui.model.Filter("Subtype", sap.ui.model.FilterOperator.EQ, Subtype));
                    // Displaying Header details
                    oBackEndModel.read("/EmpDetailsSet()", {
                        urlParameters: {
                            "$expand": "NomineeDetailsSet"
                        },
                        filters: aFilters,
                        success: (that._fGetNominationSuccess),
                        error: (that._fBackEndInvocationError)
                    });
                } else {
                    //Pernr case

                    var aFilters = [];
                    aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                    aFilters.push(new sap.ui.model.Filter("Subtype", sap.ui.model.FilterOperator.EQ, Subtype));
                    // Displaying Header details
                    oBackEndModel.read("/EmpDetailsSet()", {
                        urlParameters: {
                            "$expand": "NomineeDetailsSet"
                        },
                        filters: aFilters,
                        success: (that._fGetNominationSuccess),
                        error: (that._fBackEndInvocationError)
                    });
                }

            },

            _fGetNominationSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                if (oData.results[0].NomineeDetailsSet.results.length > 0) {
                    that.getView().getModel("NomTableMDL").setData(oData.results[0].NomineeDetailsSet.results);
                    that.getView().getModel("oGlobalModel").setProperty("/Editable", true);
                    that.getView().getModel("oGlobalModel").setProperty("/Visible", false);
                }
                else {
                    // that.getView().getModel("NomTableMDL").setProperty("/", "");
                    NomTableMDL = new JSONModel([]);
                    NomTableMDL.setData([{
                        "Name": "",
                        "Naddress": "",
                        "Relation": "",
                        "Share": "",
                        "Dob": "",
                        "Gaddress": "",
                        "Pernr": Pernr,
                        "Subtype": Subtype,
                        "BenefitType": BenefitType,
                    }]);
                    that.getView().setModel(NomTableMDL, "NomTableMDL");
                    that.getView().getModel("oGlobalModel").setProperty("/Visible", true);
                    that.getView().getModel("oGlobalModel").setProperty("/Editable", false);
                    that.getView().getModel("oGlobalModel").setProperty("/Visible", true);
                }
            },

            onPressEdit: function () {
                that.getView().getModel("oGlobalModel").setProperty("/Visible", true);
                that.getView().getModel("oGlobalModel").setProperty("/Editable", false);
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

            onPressAdd: function (oEvent) {
                var table = this.getView().getModel("NomTableMDL").getData();
                if (table.length > 0) {
                    for (var i = 0; i < table.length; i++) {
                        // if ((table[i].Name == "") || (table[i].Relation == "") || (table[i].Share == "") || (table[i].Naddress == "") || (table[i].Dob == "")) {
                        if ((table[i].Name == "") || (table[i].Relation == "") || (table[i].Share == "") || (table[i].Naddress == "")) {
                            var msg = "Please enter all the fields in the selected row before adding a new row";
                            MessageBox.warning(msg, {
                                title: "Information"
                            });
                        }
                    }
                }
                if (msg == undefined) {
                    var Model = this.getView().getModel("NomTableMDL").getData();
                    Model.push({
                        "Name": "",
                        "Naddress": "",
                        "Relation": "",
                        "Share": "",
                        "Dob": "",
                        "Gaddress": "",
                        "Pernr": Pernr,
                        "Subtype": Subtype,
                        "BenefitType": BenefitType,
                    });
                    this.getView().getModel("NomTableMDL").setData(Model);
                }
            },

            onPressDelete: function (oEvent) {
                var selectedItem = this.getView().byId("idNominationTable").getSelectedItem().getBindingContext("NomTableMDL").getPath().split("/")[1];
                var oModel = this.getView().getModel("NomTableMDL");
                var oData = oModel.getData();
                oData.splice(selectedItem, 1);
                this.getView().getModel("NomTableMDL").setData(oData);
            },

            onValidate: function () {
                total = 0;
                var ValidateFlag = false;
                //Attachment Required
                var oUploadCollection = this.getView().byId("UploadCollection"),
                    AttLength = oUploadCollection.getItems().length;
                if (AttLength == 0) {
                    ValidateFlag = true;
                    var msg = "Nomination Form is mandatory";
                    MessageBox.warning(msg, {
                        title: "Information"
                    });
                    return false;
                }
                var table = this.getView().getModel("NomTableMDL").getData();
                if (this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType") == "") {
                    sap.m.MessageBox.error("Please select the benefit type before submitting the request");
                    return false;
                }
                else if (table.length > 0) {
                    for (var i = 0; i < table.length; i++) {
                        total = total + Number(table[i].Share);
                        // if ((table[i].Name == "") || (table[i].Relation == "") || (table[i].Share == "") || (table[i].Naddress == "") || (table[i].Dob == "")) {
                        if ((table[i].Name == "") || (table[i].Relation == "") || (table[i].Share == "") || (table[i].Naddress == "")) {
                            var msg = "Please enter all the fields in the table before submitting the request";
                            MessageBox.warning(msg, {
                                title: "Information"
                            });
                            return false;
                        }
                    }
                    return true;
                }
                else {
                    return true;
                }
            },

            // onchangeNomAdd: function (oEvent) {
            //     var NomAddress = oEvent.mParameters.value;
            //     if (NomAddress >= "60") {
            //         var msg = "Check the Nomination Address";
            //         MessageBox.warning(msg, {
            //             title: "Information"
            //         });
            //         return false;
            //     }
            // },

            handleLiveChange: function (oEvent) {
                var ValueState = coreLibrary.ValueState;
                var oTextArea = oEvent.getSource(),
                    iValueLength = oTextArea.getValue().length,
                    iMaxLength = oTextArea.getMaxLength(),
                    sState = iValueLength > iMaxLength ? ValueState.Warning : ValueState.None;
                    oTextArea.setValueState(sState);
            },

            onPressSubmit: async function () {
                if (this.onValidate()) {
                    that.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", false);

                    var NominationData = {};

                    NominationData.Pernr = this.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
                    // NominationData.OtherPernr = "";
                    NominationData.Ename = this.getView().getModel("NomHeaderMDL").getProperty("/Ename");
                    NominationData.Cadre = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre");
                    NominationData.Cadre_T = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre_T");
                    NominationData.Branch = this.getView().getModel("NomHeaderMDL").getProperty("/Branch");
                    NominationData.Branch_T = this.getView().getModel("NomHeaderMDL").getProperty("/Branch_T");
                    NominationData.Zone_C = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_C");
                    NominationData.Zone_T = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_T");
                    NominationData.NomineeDetailsSet = [];

                    await that.onStartUpload(); //upload Attachment


                    var table = this.getView().getModel("NomTableMDL").getData();
                    if (table.length > 0) {
                        for (var i = 0; i < table.length; i++) {
                            NominationData.NomineeDetailsSet.push(
                                {
                                    "Name": table[i].Name,
                                    "Naddress": table[i].Naddress,
                                    "Relation": table[i].Relation,
                                    "Share": table[i].Share,
                                    // "Dob": table[i].Dob,
                                    "Gaddress": table[i].Gaddress,
                                    "Pernr": Pernr,
                                    "Subtype": Subtype,
                                    "BenefitType": BenefitType,
                                }
                            );
                        }
                    }


                    if (total !== 100) {
                        sap.m.MessageBox.error("Total Share should always be 100");
                        that.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", true);
                        return false;
                    } else if (vFlag == true) {
                        var oBackEndModel = this.getOwnerComponent().getModel("NominationData");
                        oBackEndModel.setUseBatch(false);
                        sap.ui.core.BusyIndicator.show(0);

                        oBackEndModel.create(
                            "/EmpDetailsSet", NominationData, {
                            success: jQuery.proxy(this._fcreateSuccess, this),
                            error: jQuery.proxy(this._fBackEndInvocationError, this)
                        });
                    }
                }
            },

            _fcreateSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", true);

                if (response.statusCode == "201") {
                    sap.m.MessageBox.success("Successfully submitted!", {
                        title: "Success",
                        actions: [MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                // that.getOwnerComponent().getRouter().navTo("Advance");
                                that.onPressCancel();
                                //clearing the fields,post submission
                            }
                        }
                    });

                } else {
                    sap.m.MessageBox.error("Error Occured at backend", {
                        title: "Error"
                    });
                }
            },

            onPressCancel: function () {
                this.getView().getModel("NomHeaderMDL").setProperty("/BenefitType", "");
                this.getView().getModel("NomHeaderMDL").setProperty("/Subtype", "");

                this.getView().getModel("NomTableMDL").setProperty("/", "");
            },

            //Event triggered on click of Switch user link at Header
            onPressSwitchUser: function () {
                if (!this.oSwitchUserDialog) {
                    this.oSwitchUserDialog = sap.ui.xmlfragment("swicthUser",
                        "zterminalreq.Fragment.SwitchUserDialog", this);
                    this.getView().addDependent(this.oSwitchUserDialog);
                }
                this.getView().getModel("oGlobalModel").setProperty("/sOthersPernr", "");
                this.oSwitchUserDialog.open();
            },

            //Event triggered on F4 of switch pernr input is selected
            onValueHelpWithSuggestionsRequested: function (oEvent) {
                this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
                this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag",
                    "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialog);
                this.EmpInput = oEvent.getSource();
                this._oValueHelpDialog.open();
                this.CompanyCode = sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").getValue();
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

            //Event triggered on Search is utilized in F4 help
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

            //Event triggered on Branch checkbox is selected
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

            //Event triggered on Zone checkbox is selected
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

            //Event triggered on "OK" button of f4 help dialog is pressed
            onConfirm: function (oEvent) {
                sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
                this._oValueHelpDialog.destroy();
            },

            //Event triggered on cancel/close of F4 Dialog is pressed
            fnCancel: function () {
                this._oValueHelpDialog.destroy();
                this.CompanyCode = "*";
                this.branch = "N";
                this.zone = "N";
            },

            //Event triggered on Switch user Dialog OK button is triggered
            onSwitchUserOk: function (oEvent) {
                var otherUser = sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").getValue();
                if (otherUser) {
                    //Internal method to call the API and display the data.
                    this._fnDisplayOtherPernr(otherUser);
                    //clear the data and destroy the dialog
                    sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").setValue("");
                    this.oSwitchUserDialog.close();
                    this.oSwitchUserDialog.destroy();
                    this.oSwitchUserDialog = null;
                } else {
                    this.oSwitchUserDialog.close();
                }
            },

            _fnDisplayOtherPernr: function (otherUser) {
                if (otherUser.trim() !== "") {
                    sOthersPernr = otherUser;
                    this.getView().byId("idOthersSwitchUserBtn").setType("Emphasized");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Transparent");
                    this.resetPageData();
                    // this.onPressCancel();

                } else {
                    sap.m.MessageToast.show("Enter Employee Number");
                }

            },

            //Event triggered on click on cancel at Switch user Dialog
            onSwitchUserCancel: function () {
                this.oSwitchUserDialog.destroy();
                this.oSwitchUserDialog = null;
            },

            onPressSelfUser: function (oEvent) {
                if (oEvent.getSource().getType() !== "Emphasized") {
                    sOthersPernr = "";
                    this.getView().byId("idOthersSwitchUserBtn").setType("Transparent");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Emphasized");
                    this.resetPageData();
                    // this.onPressCancel();
                } else {
                    sap.m.MessageToast.show("Already in self mode");
                }
            },

            resetPageData: function () {

                var oBackEndModel = this.getOwnerComponent().getModel("NominationData");
                sap.ui.core.BusyIndicator.show();

                if (sOthersPernr !== "") {
                    //OtherPerrn case

                    //Displaying Header details
                    var aFilters = [];
                    aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sOthersPernr));
                    // Displaying Header details
                    oBackEndModel.read("/EmpDetailsSet()", {
                        urlParameters: {
                            "$expand": "NomineeDetailsSet"
                        },
                        filters: aFilters,
                        success: (that._fGetHeaderSuccess),
                        error: (that._fBackEndInvocationError)
                    });
                } else {
                    //Pernr case

                    //Displaying Header details
                    var aFilters = [];
                    aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                    // Displaying Header details
                    oBackEndModel.read("/EmpDetailsSet()", {
                        urlParameters: {
                            "$expand": "NomineeDetailsSet"
                        },
                        filters: aFilters,
                        success: (that._fGetHeaderSuccess),
                        error: (that._fBackEndInvocationError)
                    });

                }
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

            // Attachment
            onChange: function (oEvent) {
                var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
                oEvent.getSource().removeAllItems(); //Not allowing multiple file upload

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
                for (var a = 0; a < UI_items.length; a++) {
                    if (uploadedFileNam == UI_items[a].getFileName()) {
                        var msg = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
                        MessageBox.success(msg, {
                            title: "Information"
                        });
                        oEvent.getSource().removeItem(a);
                        return;
                    }
                }

                //  MessageToast.show("Event change triggered");
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();


                var obj = {
                    "FileContent": fileContent,
                    "FileID": Math.floor(Math.random() * 143143),
                };
                oModelData.Attachments = []; //Not allowing multiple file upload
                oModelData.Attachments.push(obj);
            },

            onFileDeleted: function (oEvent) {
                MessageToast.show("Event fileDeleted triggered");
            },

            onFilenameLengthExceed: function () {
                MessageToast.show("Maximum characters of length 50 is allowed for file name");
            },

            onStartUpload: async function (oEvent) {
                var oUploadCollection = this.getView().byId("UploadCollection");
                var cFiles = oUploadCollection.getItems().length;
                var uploadInfo = cFiles + " file(s)";

                var UI_items = oUploadCollection.getItems();
                var oModelData = this.getView().getModel("ProjectData").getData();
                if (oModelData.Attachments.length > 0) {
                    for (var i = 0; i < oModelData.Attachments.length; i++) {
                        var attachFound = false;
                        var oModelData_fileName = oModelData.Attachments[i].FileContent.name;
                        for (var j = 0; j < UI_items.length; j++) {
                            if (oModelData.Attachments[i].FileContent.name == UI_items[j].getFileName()) {
                                attachFound = true;
                            }
                        }
                        if (attachFound == false) {
                            oModelData.Attachments.splice(i, 1);
                            // i = -1; //should always start the first for-loop from i=0, if an item unmatches and removed
                        }
                    }
                }

                if (cFiles > 0) {
                    oUploadCollection.upload();
                    //MessageToast.show("Method Upload is called (" + uploadInfo + ")");
                    // MessageBox.information("Uploaded " + uploadInfo);
                }
            },

            onBeforeUploadStarts: async function (oEvent) {
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                var iLength = oModelData.Attachments.length;
                for (var k = 0; k < iLength; k++) {
                    var p = 0;
                    // Header Slug
                    var oCustomerHeaderSlug = new sap.m.UploadCollectionParameter({
                        name: "slug",
                        value: oEvent.getParameter("fileName")
                    });
                    oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
                    var that = this;
                    // var i = this.getView().getModel("NominationData");
                    // var c = new sap.m.UploadCollectionParameter({
                    //     name: "x-csrf-token",
                    //     value: i.getSecurityToken()
                    // });
                    // this.token = c.getProperty("value");
                    // var oPf_No = this.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
                    var typeNom = this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType");
                    var branch = this.getView().getModel("NomHeaderMDL").getProperty("/Branch");
                    var zone = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_C");
                    var scadre = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre");
                    // var saDate = new Date();
                    // var saTime = '';

                    // this.slug = HeaderPF1 + "|" + typeNom + "|" + oModelData.Attachments[k].FileContent.name;
                    this.slug = HeaderPF1 + "|" + branch + "|" + zone + "|" + scadre + "|" + oModelData.Attachments[k].FileContent.name + "|" + typeNom;
                    var e = {
                        "x-csrf-token": oServiceModel.getSecurityToken(),
                        slug: this.slug
                    };
                    sap.ui.core.BusyIndicator.show(0);
                    await new Promise((resolve, reject) => {
                        jQuery.ajax({
                            type: "POST",
                            url: oServiceModel.sServiceUrl + "/AttachmentSet",
                            headers: e,
                            cache: false,
                            contentType: false,
                            processData: false,
                            data: oModelData.Attachments[k].FileContent,
                            async: false,
                            success: function (e) {
                                p++;
                                if (iLength === p) {
                                    sap.ui.core.BusyIndicator.hide();
                                    oModelData.Attachments = [];
                                }
                                vFlag = true;
                            },
                            error: function (e) {
                                sap.ui.core.BusyIndicator.hide();
                                var o = new DOMParser;
                                var a = o.parseFromString(e.responseText, "application/xml");
                                sap.m.MessageBox.show(a.documentElement.textContent);
                                // that.getView().getModel("ProjectData").refresh(true);
                                vFlag = false;
                            }
                        })
                    });
                }
            },

            onUploadComplete: function (oEvent) {
                var sUploadedFileName = oEvent.getParameter("files")[0].fileName;
                setTimeout(function () {
                    var oUploadCollection = this.getView().byId("UploadCollection");

                    for (var i = 0; i < oUploadCollection.getItems().length; i++) {
                        if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
                            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
                            break;
                        }
                    }

                    // delay the success message in order to see other messages before
                    // MessageToast.show("Event uploadComplete triggered");
                }.bind(this), 8000);
            },
        });
    }); 
