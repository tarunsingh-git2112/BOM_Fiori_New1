sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "zmtradminintrareq/model/formatter",
    "sap/m/UploadCollectionParameter",
    'sap/m/Dialog',
    'sap/m/Button',
    'sap/m/ButtonType',
    'sap/m/Text',
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, ValueHelpDialog, JSONModel, DateFormat, MessageBox, MessageToast, formatter, UploadCollectionParameter, Dialog, Button, ButtonType, Text, Filter, FilterOperator) {
        "use strict";
        var that, IntraTransferLocalMDL, sPernr, aSearch, aField, aFlag, aDepartment, aBranch, aZone, aCityAgl, aRefTO, aHOTransferInput = {}, aHOTransferBranchInput = {}, sFinalTokens, OfficerItemModel, OfficerBranchItemModel, Path, oServiceModel, excelContent = [], HOTransferHistoryMDL;
        return Controller.extend("zmtradminintrareq.controller.View1", {
            onInit: function () {
                that = this;
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("idOfficer").setVisible(false);
                    this.getView().byId("idAward").setVisible(false);
                    return;
                }
                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel();

                //Local Model
                IntraTransferLocalMDL = new JSONModel();
                this.getView().setModel(IntraTransferLocalMDL, "IntraTransferLocalMDL");
                IntraTransferLocalMDL.setSizeLimit("10000");

                //History Model
                HOTransferHistoryMDL = new JSONModel();
                this.getView().setModel(HOTransferHistoryMDL, "HOTransferHistoryMDL");
                HOTransferHistoryMDL.setSizeLimit("10000");

                //Officer Item Table
                var sEmptyUC = [];
                OfficerItemModel = new JSONModel([]);
                OfficerItemModel.setData(sEmptyUC);
                this.getView().setModel(OfficerItemModel, "OfficerItemModel");

                //Officer Branch Item Table
                var sEmptyUC = [];
                OfficerBranchItemModel = new JSONModel([]);
                OfficerBranchItemModel.setData(sEmptyUC);
                this.getView().setModel(OfficerBranchItemModel, "OfficerBranchItemModel");


                //Uncomment below 2 lines before deploying
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);

                // sPernr = "25265";
                // sPernr = "23651";
                // sPernr = "30496";
                // sPernr = "20490";
                // sPernr = "25646";
                // sPernr = "14295";
                // sPernr = "18018";
                // sPernr = "16122";
                // sPernr = "28423";
                // sPernr = "21550";
                // sPernr = "32330";
                // sPernr = "15440";
                // sPernr = "36192";
                // sPernr = "15515";
                // sPernr = "21577";
                // sPernr = "21399";

                aHOTransferInput.Pernr = sPernr;
                aHOTransferInput.InputFlag = "T";
                aHOTransferInput.OfficerAwardFlag = "";
                var a = [];
                aHOTransferInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show();

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferInput, {
                    success: jQuery.proxy(this._fGetHeaderSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });
            },

            _fGetHeaderSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();

                if (oData.Error === "") {
                    that.getView().getModel("IntraTransferLocalMDL").setData(oData);

                } else {
                    sap.m.MessageBox.error(oData.Error);
                    this.getView().byId("ObjectPageSectionHistory").setVisible(false);
                    this.getView().byId("ObjectPageSectionFirst").setVisible(false);
                    this.getView().byId("ObjectPageSubSectionBranch").setVisible(false);
                    this.getView().byId("idBtnValidate").setVisible(false);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/ValidateBranchVisible", false);
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/SubmitBranchVisible", false);
                }
            },

            _fBackEndInvocationError: function (oData, response) {
                debugger;
                sap.ui.core.BusyIndicator.hide();
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitEnable", true);
                var sMsg;
                if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                    sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].ageage;
                } else {
                    sMsg = oData.responseText;
                }
                sap.m.MessageBox.error(sMsg);
            },

            //Officer/Award button
            _onOfficerAwardPress: function (oEvent) {
                this.clearData();

                if (oEvent.getParameters().id.includes("Officer")) { //officer
                    aHOTransferInput.OfficerAwardFlag = "O";
                    that.getView().byId("idOfficer").setType("Emphasized");
                    that.getView().byId("idAward").setType("Ghost");
                } else if (oEvent.getParameters().id.includes("Award")) { //Award
                    aHOTransferInput.OfficerAwardFlag = "A";
                    that.getView().byId("idOfficer").setType("Ghost");
                    that.getView().byId("idAward").setType("Emphasized");
                }

                aHOTransferInput.InputFlag = "T";
                var a = [];
                aHOTransferInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferInput, {
                    success: jQuery.proxy(this._fGetSegButtonSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });
            },

            _fGetSegButtonSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("IntraTransferLocalMDL").setData(oData);

                if (oData.OfficerAwardFlag == "O" || oData.OfficerAwardFlag == "A") {
                    if (oData.Error !== "") {
                        sap.m.MessageBox.error(oData.Error);
                        that.getView().byId("idSelPernr").setVisible(false);
                        that.getView().byId("idGoButton").setVisible(false);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(false);
                        that.getView().byId("idMessageupload").setVisible(false);
                        that.getView().byId("UploadCollection").setVisible(false);
                        that.getView().byId("idBtnValidate").setVisible(false);
                        that.getView().byId("idBtnSubmit").setVisible(false);
                        that.getView().byId("idBtnBranchValidate").setVisible(false);
                        that.getView().byId("idBtnBranchSubmit").setVisible(false);
                        that.getView().byId("idBtnCancel").setVisible(false);
                    } else {
                        that.getView().byId("idSelPernr").setVisible(true);
                        that.getView().byId("idGoButton").setVisible(true);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(true);
                        // that.getView().byId("idMessageupload").setVisible(true); //commented for now
                        // that.getView().byId("UploadCollection").setVisible(true); //commented for now
                        that.getView().byId("idBtnValidate").setVisible(true);
                        that.getView().byId("idBtnSubmit").setVisible(false);
                        that.getView().byId("idBtnBranchValidate").setVisible(false);
                        that.getView().byId("idBtnBranchSubmit").setVisible(false);
                        that.getView().byId("idBtnCancel").setVisible(false);
                    }
                }

                if (oData.OfficerAwardFlag == "O") {
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/AwardVisible", false);
                } else if (oData.OfficerAwardFlag == "A") {
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/AwardVisible", true);
                }
            },

            //common function to refresh and clear data
            clearData: function () {
                this.getView().byId("idSelPernr").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("IntraTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                this.getView().getModel("OfficerItemModel").setData([]);
                this.getView().getModel("OfficerItemModel").refresh();
                that.getView().getModel("OfficerItemModel").updateBindings();

                that.getView().byId("idtableText").setText("");

                var oUploadCollection = this.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            //F4 Help for Pernr List
            onValueHelpPernr: function (oEvent) {
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select PF Number",
                    supportMultiselect: true,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        var aTokens = oControlEvent.getParameter("tokens");
                        this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    selectionChange: function (oControlEvent) {
                        var aTokens = oControlEvent.getParameter("tokens");
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "PF Number",
                        template: "CODE"
                    }, {
                        label: "Name",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'P', aDepartment = '', aBranch = '', aRefTO = '',
                    aZone = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneCode"),
                    aCityAgl = '', aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");

                oValueHelpDialog.getTable().setEnableSelectAll(false);
                oValueHelpDialog.getTable().setMinAutoRowCount(6);
                // oValueHelpDialog.getTable().setVisibleRowCountMode("Fixed");
                // oValueHelpDialog.getTable().setThreshold(6);
                // oValueHelpDialog.getTable().setVisibleRowCount(6);
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns").oData.cols
                        });

                        // oValueHelpDialog.getTable().setVisibleRowCountMode("Fixed");
                        // oValueHelpDialog.getTable().setThreshold(6);
                        // oValueHelpDialog.getTable().setVisibleRowCount(6);
                        // oValueHelpDialog.setContentWidth("50px");
                        oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //remember selection of selected pernr's from screen
                        oValueHelpDialog.update(); //refresh the table with final selected values

                        // oValueHelpDialog.getTable().addSelectionInterval(1,1);
                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show(0);

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //Go Button
            onPressGo: function () {
                var sTokens = this.getView().byId("idSelPernr").getTokens(),
                    sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");

                if (sTokens.length > 0) {
                    for (var i = 0; i <= sTokens.length - 1; i++) {
                        if (i == 0) {
                            sFinalTokens = sTokens[i].getKey();
                        } else {
                            sFinalTokens = sFinalTokens + "," + sTokens[i].getKey();
                        }
                    }

                    if (sOfficerAwardFlag == "O") {
                        aHOTransferInput.OfficerAwardFlag = "O";
                    } else if (sOfficerAwardFlag == "A") {
                        aHOTransferInput.OfficerAwardFlag = "A";
                    }

                    aHOTransferInput.InputFlag = "G";
                    aHOTransferInput.PernrList = sFinalTokens;
                    var a = [];
                    aHOTransferInput.ItemSet = a;

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.create(
                        "/HeaderSet", aHOTransferInput, {
                        success: jQuery.proxy(this._fGetOfficerItemSuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError, this)
                    });

                } else {
                    sap.m.MessageBox.error("Please Select PF Number From F4.");
                }

            },

            _fGetOfficerItemSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("IntraTransferLocalMDL").setProperty("/Count", oData.ItemSet.results.length);

                if (oData.Message !== "") {
                    that.getView().byId("idtableText").setVisible(true);
                    that.getView().byId("idtableText").setText(oData.Message);
                }

                that.getView().getModel("OfficerItemModel").setData(oData.ItemSet.results);
                that.getView().getModel("OfficerItemModel").updateBindings();

                //make columns non-editable initially - New Branch, New Dept, New Position
                // for (var i = 0; i <= oData.ItemSet.results.length - 1; i++ ) {
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[9].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[10].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[11].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty("/" + i + "/ManualTransfer", 'No');
                // }

                //Editable when Staffofficer = X (17/01/2023) and initially non editable(view)
                if (oData.StaffOfficer === "X") {
                    for (var i = 0; i <= oData.ItemSet.results.length - 1; i++)
                        that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[8].setEditable(true);
                }
                else {
                    for (var i = 0; i <= oData.ItemSet.results.length - 1; i++)
                        that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[8].setEditable(false);
                }


                //Fix first column of table
                that.getView().byId("idOfficerCreateMassTOTable").setFixedColumnCount(3);

                //Show Submit/Validate button
                if (oData.SuccessAll == "S") {
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(true);
                } else {
                    that.getView().byId("idBtnValidate").setVisible(true);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                }

            },


            onValueHelpNewZone: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnValidate").setVisible(true);
                that.getView().byId("idBtnSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Zone",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Dept, Position as initial
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Zone",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'Z', aDepartment = '', aBranch = '', aCityAgl = '',
                    aZone = '',
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();
                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Zone Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();

            },
            //New Branch F4 Help
            onValueHelpNewBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnValidate").setVisible(true);
                that.getView().byId("idBtnSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Branch",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Dept, Position as initial
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'B', aDepartment = '', aBranch = '', aCityAgl = '',
                    aZone = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Branch Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();

            },

            //New Dept F4 Help
            onValueHelpNewDepartment: function (oEvent) {
                debugger;
                Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnValidate").setVisible(true);
                that.getView().byId("idBtnSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Department",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Position as initial
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditPosition", true); //New Position F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'D', aDepartment = '', aCityAgl = '',
                    aBranch = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        debugger;
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Department Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    debugger;
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //New Position F4 Help
            onValueHelpNewPosition: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnValidate").setVisible(true);
                that.getView().byId("idBtnSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Position",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        // comment () split and passing entire values (12.12.24)
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);
                        that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].mProperties.text.replace(/\d+/g, '').replace("()", ''));

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'S', aCityAgl = '',
                    aDepartment = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/DeptBfRep"),
                    aBranch = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Position Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //Attachment as create deep entity call
            onAttachmentPress: function (oEvent) {
                var oUploadCollection = oEvent.getSource();
                oEvent.getSource().removeAllItems(); // not allowing multiple file upload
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

                sap.m.MessageToast.show("File Selected");
                // For Files to base64 string array-----
                //	var j = 0;
                //	var filedata = [];
                excelContent = [];
                that = this;
                if (window.File && window.FileReader && window.FileList && window.Blob) {
                    // var viewId = this.getView().getId();
                    // var b = document.getElementById(viewId + "--UploadCollection");
                    //	b.addEventListener('change', handleFileSelect, false);
                    this.handleFileSelect(oEvent);
                } else {
                    //alert('The File APIs are not fully supported in this browser.');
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
                    /*	var fname = files.item(name).name;
                        var fileName = files.item(name).name;
                        var ftype = files.item(name).type;*/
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
                        oModelData.Attachments = []; // not allowing multiple file upload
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

            //Validate or Submit Button
            onPressSubmit: function (oEvent) {
                var oHeadData = {}, aItemData = [], sStatus;

                oHeadData.Pernr = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Pernr");
                oHeadData.Name = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Name");
                oHeadData.BranchCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchCode");
                oHeadData.BranchText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchText");
                oHeadData.ZoneCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneCode");
                oHeadData.ZoneText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneText");
                oHeadData.CadreCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreCode");
                oHeadData.CadreDesignation = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreDesignation");
                oHeadData.Error = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Error");
                oHeadData.PernrList = sFinalTokens;
                oHeadData.Message = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Message");
                oHeadData.OfficerAwardFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");
                oHeadData.Represent = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Represent");
                oHeadData.SuccessAll = this.getView().getModel("IntraTransferLocalMDL").getProperty("/SuccessAll");

                //Item Data
                aItemData = this.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();
                oHeadData.ItemSet = aItemData;

                //Attachments
                var oUploadCollection = this.getView().byId("UploadCollection"),
                    AttLength = oUploadCollection.getItems().length;
                if (AttLength > 0) {
                    var oModel = this.getView().getModel("ProjectData");
                    var oModelData = oModel.getData();
                    var aFinalAttachArray = [];
                    var aAttachObj = {
                        Pernr: this.getView().getModel("IntraTransferLocalMDL").getProperty("/Pernr"),
                        RequestId: '',
                        FileName: oModelData.Attachments[0].Fname,
                        Value: oModelData.Attachments[0].Fdata,
                        MimeType: oModelData.Attachments[0].Ftype
                    };
                    aFinalAttachArray.push(aAttachObj);

                    oHeadData.AttachmentSet = aFinalAttachArray;
                } else {
                    var msg = "Signature is mandatory";
                    // MessageBox.warning(msg, {        //commented for now
                    //     title: "Information"
                    // });
                    // return;
                }

                if (oEvent.getParameters().id.includes("Submit")) {
                    sStatus = "Submit";
                } else if (oEvent.getParameters().id.includes("Validate")) {
                    sStatus = "Validate";
                }

                //Validate
                if (sStatus == "Validate") {
                    oHeadData.InputFlag = "V";
                }

                //Submit
                if (sStatus == "Submit") {
                    oHeadData.InputFlag = "S";
                }

                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/HeaderSet", oHeadData, {
                    success: jQuery.proxy(this._fvalidateSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });

            },

            _fvalidateSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                if (oData.Message !== "") {
                    that.getView().byId("idtableText").setVisible(true);
                    that.getView().byId("idtableText").setText(oData.Message);
                }

                // if (oData.InputFlag == "V") { //Validate
                //Re-Binding Head Data
                that.getView().getModel("IntraTransferLocalMDL").setData(oData);

                //Re-Binding Items Table
                that._fGetOfficerItemSuccess(oData);
                // }

                if (oData.InputFlag == "S" && oData.SuccessAll == "S") { //Submit
                    sap.m.MessageBox.success("Transfer Order(s) validated successfully.", {
                        title: "Success",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                // that.getView().byId("ObjectPageLayout").setSelectedSection(that.getView().byId("ObjectPageSectionHistory"));
                            }
                        }

                    });
                    that.clearData();
                }

            },

            onChangeSection: function (oEvent) {

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionHistory") === true) {
                    var historyaHOTransferInput = {};
                    historyaHOTransferInput.Pernr = sPernr;
                    historyaHOTransferInput.InputFlag = "H";

                    //Hiding Buttons
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnBranchValidate").setVisible(false);
                    that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                    this.getView().byId("idClaimHistoryTable").removeSelections();

                    var sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");
                    if (sOfficerAwardFlag == "O") {
                        historyaHOTransferInput.OfficerAwardFlag = "O";
                    } else if (sOfficerAwardFlag == "A") {
                        historyaHOTransferInput.OfficerAwardFlag = "A";
                    }

                    var a = [];
                    historyaHOTransferInput.ItemSet = a;
                    historyaHOTransferInput.HistorySet = a;

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show(0);

                    oBackEndModel.create(
                        "/HeaderSet", historyaHOTransferInput, {
                        success: jQuery.proxy(this._fGetHistorySuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError, this)
                    });

                }

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionFirst") === true) { //Create Mass TO
                    this.clearData();
                    that.getView().byId("idSelPernr").setVisible(false);
                    that.getView().byId("idGoButton").setVisible(false);
                    that.getView().byId("idOfficerCreateMassTOTable").setVisible(false);
                    that.getView().byId("idMessageupload").setVisible(false);
                    that.getView().byId("UploadCollection").setVisible(false);
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnBranchValidate").setVisible(false);
                    that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                }

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionBranch") === true) { //Branch TO
                    this.clearData_forBranch();
                    that.getView().byId("idOfficerCreateMassTOBranchTable").setVisible(false);
                    that.getView().byId("idMessageupload_forBranch").setVisible(false);
                    that.getView().byId("UploadCollection_forBranch").setVisible(false);
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnBranchValidate").setVisible(false);
                    that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                }

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionReportTO") === true) {
                    //Hiding Buttons
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnBranchValidate").setVisible(false);
                    that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                }

            },

            _fGetHistorySuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("HOTransferHistoryMDL").setData(oData.HistorySet);
            },

            //Selction of item to cancel - For History
            onSelectionHistoryItemCancel: function (oEvent) {
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelPfNo", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().Pernr);
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelReqID", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().RequestId);
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelProcessedDate", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ProcessedDate);
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelApprovalDate", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ApprovalDate);
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelType", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().Type);
                this.getView().getModel("IntraTransferLocalMDL").setProperty("/SelReqStatus", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ReqStatus);

                var sReqStatus = this.getView().getModel("IntraTransferLocalMDL").getProperty("/SelReqStatus");
                if (sReqStatus == "R" || sReqStatus == "A") {
                    this.getView().byId("idBtnCancel").setVisible(false);
                } else {
                    this.getView().byId("idBtnCancel").setVisible(true);
                }

            },

            //Cancel button - For History
            onPressCancel: function () {
                var dialog = new Dialog({
                    title: 'Confirmation',
                    type: 'Message',
                    content: new Text({ text: 'Are you sure you want to cancel the request?' }),
                    beginButton: new Button({
                        type: ButtonType.Emphasized,
                        text: 'Submit',
                        press: function () {
                            var historyCancelHOTransferInput = {},
                                sPfNo = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelPfNo"),
                                sReqId = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelReqID"),
                                sProcessedDate = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelProcessedDate"),
                                sApprovalDate = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelApprovalDate"),
                                sType = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelType"),
                                sReqStatus = that.getView().getModel("IntraTransferLocalMDL").getProperty("/SelReqStatus");

                            historyCancelHOTransferInput.RequestId = sReqId;

                            //Payload for Cancel
                            var oTemp_JSON = new JSONModel({
                                "Pernr": sPfNo,
                                "RequestId": sReqId,
                                "ProcessedDate": sProcessedDate,
                                "ApprovalDate": sApprovalDate,
                                "Type": sType,
                                "ReqStatus": sReqStatus
                            });

                            var oBackEndModel = that.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.create(
                                "/HistorySet", oTemp_JSON.getData(), {
                                success: jQuery.proxy(that._fGetHistorySuccessUponCancel, that),
                                error: jQuery.proxy(that._fBackEndInvocationError, that)
                            });

                            // MessageToast.show('Cancellation Request - sent for approval!');
                            dialog.close();
                        }
                    }),
                    endButton: new Button({
                        text: 'Cancel',
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
            },

            //refresh History table upon cancel
            _fGetHistorySuccessUponCancel: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();

                that.getView().byId("idClaimHistoryTable").removeSelections();
                that.getView().byId("idBtnCancel").setVisible(false);

                var historyaHOTransferInput = {};
                historyaHOTransferInput.Pernr = sPernr;
                historyaHOTransferInput.InputFlag = "H";

                var sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");
                if (sOfficerAwardFlag == "O") {
                    historyaHOTransferInput.OfficerAwardFlag = "O";
                } else if (sOfficerAwardFlag == "A") {
                    historyaHOTransferInput.OfficerAwardFlag = "A";
                }

                var a = [];
                historyaHOTransferInput.ItemSet = a;
                historyaHOTransferInput.HistorySet = a;

                //refresh Req OverView table
                var oBackEndModel = that.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.create(
                    "/HeaderSet", historyaHOTransferInput, {
                    success: jQuery.proxy(that._fGetHistorySuccessReject, that),
                    error: jQuery.proxy(that._fBackEndInvocationError, that)
                });

            },

            //success rejection read call - History
            _fGetHistorySuccessReject: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("HOTransferHistoryMDL").setData(oData.HistorySet);
                sap.m.MessageToast.show("Successfully Rejected");
            },

            //Search bar for History
            onLiveSearchTable: function (oEvent) {
                var bFilter = [];
                var orFilter = [];

                if (oEvent) {
                    var sValue = oEvent.getParameters().newValue.trim();
                } else {
                    var sValue = this.getView().byId("idlivesearch").getValue();
                }

                orFilter.push(new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ProcessedDate", sap.ui.model.FilterOperator.EQ, sValue));
                orFilter.push(new sap.ui.model.Filter("ApprovalDate", sap.ui.model.FilterOperator.EQ, sValue));
                orFilter.push(new sap.ui.model.Filter("Type", sap.ui.model.FilterOperator.Contains, sValue));
                orFilter.push(new sap.ui.model.Filter("ReqStatus", sap.ui.model.FilterOperator.Contains, sValue));

                bFilter.push(new sap.ui.model.Filter(orFilter, false));

                if (sValue) {

                    this.getView().byId("idClaimHistoryTable").getBinding("items").filter(bFilter);

                } else {

                    this.getView().byId("idClaimHistoryTable").getBinding("items").filter([]);
                    this.getView().getModel("HOTransferHistoryMDL").setData([]);
                    this.getView().getModel("HOTransferHistoryMDL").refresh();

                    //backend read call for History
                    var bhistoryaHOTransferInput = {};
                    bhistoryaHOTransferInput.Pernr = sPernr;
                    bhistoryaHOTransferInput.InputFlag = "H";

                    var bOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");
                    if (bOfficerAwardFlag == "O") {
                        bhistoryaHOTransferInput.OfficerAwardFlag = "O";
                    } else if (bOfficerAwardFlag == "A") {
                        bhistoryaHOTransferInput.OfficerAwardFlag = "A";
                    }

                    var a = [];
                    bhistoryaHOTransferInput.ItemSet = a;
                    bhistoryaHOTransferInput.HistorySet = a;

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show(0);

                    oBackEndModel.create(
                        "/HeaderSet", bhistoryaHOTransferInput, {
                        success: jQuery.proxy(this._fGetHistorySuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError, this)
                    });

                }

            },

            //Handle Link - Report To Section
            handleLinkPress: function () {
                var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
                oCrossAppNavigator.isIntentSupported(["Transfer-order"])
                    .done(function (aResponses) { })
                    .fail(function () { });
                var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
                    target: {
                        semanticObject: "Transfer",
                        action: "order"
                    }
                }));

                var url = window.location.href.split('#')[0] + hash;
                sap.m.URLHelper.redirect(url, true);
            },

            //clear data in Branch case
            clearData_forBranch: function () {
                // this.getView().byId("idSelPernr").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("IntraTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                this.getView().getModel("OfficerBranchItemModel").setData([]);
                this.getView().getModel("OfficerBranchItemModel").refresh();
                that.getView().getModel("OfficerBranchItemModel").updateBindings();

                that.getView().byId("idtableTextBranch").setText("");

                var oUploadCollection = this.getView().byId("UploadCollection_forBranch");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            //Officer/Award button for Branch
            _onOfficerAwardBranchPress: function (oEvent) {
                this.clearData_forBranch();

                that.getView().byId("idBtnBranchValidate").setVisible(false);
                that.getView().byId("idBtnBranchSubmit").setVisible(false);

                if (oEvent.getParameters().id.includes("Officer")) { //officer
                    aHOTransferBranchInput.OfficerAwardFlag = "O";
                    that.getView().byId("idOfficer_Branch").setType("Emphasized");
                    that.getView().byId("idAward_Branch").setType("Ghost");
                } else if (oEvent.getParameters().id.includes("Award")) { //Award
                    aHOTransferBranchInput.OfficerAwardFlag = "A";
                    that.getView().byId("idOfficer_Branch").setType("Ghost");
                    that.getView().byId("idAward_Branch").setType("Emphasized");
                }

                aHOTransferBranchInput.InputFlag = "I";
                aHOTransferBranchInput.SecondTO = "X";

                aHOTransferBranchInput.BranchCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchCode");
                aHOTransferBranchInput.BranchText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchText");
                aHOTransferBranchInput.ZoneCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneCode");
                aHOTransferBranchInput.ZoneText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneText");
                aHOTransferBranchInput.CadreCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreCode");
                aHOTransferBranchInput.CadreDesignation = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreDesignation");
                aHOTransferBranchInput.Error = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Error");
                aHOTransferBranchInput.Message = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Message");
                aHOTransferBranchInput.Name = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Name");
                aHOTransferBranchInput.Pernr = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Pernr");
                aHOTransferBranchInput.PernrList = '';
                aHOTransferBranchInput.Represent = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Represent");;
                aHOTransferBranchInput.SuccessAll = this.getView().getModel("IntraTransferLocalMDL").getProperty("/SuccessAll");;

                var a = [];
                aHOTransferBranchInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferBranchInput, {
                    success: jQuery.proxy(this._fGetSegButtonBranchSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });

            },

            _fGetSegButtonBranchSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("IntraTransferLocalMDL").setData(oData);

                if (oData.OfficerAwardFlag == "O" || oData.OfficerAwardFlag == "A") {
                    if (oData.Error !== "") {
                        sap.m.MessageBox.error(oData.Error);
                        that.getView().byId("idOfficerCreateMassTOBranchTable").setVisible(false);
                        that.getView().byId("idMessageupload_forBranch").setVisible(false);
                        that.getView().byId("UploadCollection_forBranch").setVisible(false);
                        that.getView().byId("idBtnBranchValidate").setVisible(false);
                        that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    } else {
                        that.getView().byId("idOfficerCreateMassTOBranchTable").setVisible(true);
                        that.getView().byId("idMessageupload_forBranch").setVisible(false); //temporarily hiding
                        that.getView().byId("UploadCollection_forBranch").setVisible(false); //temporarily hiding
                        that.getView().byId("idBtnBranchValidate").setVisible(true);
                        that.getView().byId("idBtnBranchSubmit").setVisible(false);
                    }
                }

                if (oData.OfficerAwardFlag == "O") {
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/AwardVisible", false);
                } else if (oData.OfficerAwardFlag == "A") {
                    that.getView().getModel("IntraTransferLocalMDL").setProperty("/AwardVisible", true);
                }


                that.getView().getModel("IntraTransferLocalMDL").setProperty("/Count", oData.ItemSet.results.length);

                if (oData.Message !== "") {
                    that.getView().byId("idtableTextBranch").setVisible(true);
                    that.getView().byId("idtableTextBranch").setText(oData.Message);
                }

                that.getView().getModel("OfficerBranchItemModel").setData(oData.ItemSet.results);
                that.getView().byId("idOfficerCreateMassTOBranchTable").clearSelection();
                that.getView().getModel("OfficerBranchItemModel").updateBindings();

                //Fix first column of table
                that.getView().byId("idOfficerCreateMassTOBranchTable").setFixedColumnCount(3);

                //Show Submit/Validate button
                if (oData.SuccessAll == "S") {
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnBranchValidate").setVisible(false);
                    that.getView().byId("idBtnBranchSubmit").setVisible(true);
                } else {
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    if (oData.Error !== "") {
                        that.getView().byId("idBtnBranchValidate").setVisible(false);
                    } else {
                        that.getView().byId("idBtnBranchValidate").setVisible(true);
                    }
                    that.getView().byId("idBtnBranchSubmit").setVisible(false);
                }

            },
            //New Zone F4 help for zone section 
            onValueHelpNewZone_forBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerBranchItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnBranchValidate").setVisible(true);
                that.getView().byId("idBtnBranchSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Zone",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Dept, Position as initial
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRepText", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel('OfficerItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Zone",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'Z', aDepartment = '', aBranch = '',
                    aCityAgl = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/CityAgglomeration"),
                    aZone = '',
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Zone Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },
            //New Branch F4 help for Branch section 
            onValueHelpNewBranch_forBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerBranchItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnBranchValidate").setVisible(true);
                that.getView().byId("idBtnBranchSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Branch",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/ZbranchBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/ZbranchBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Dept, Position as initial
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRepText", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel('OfficerItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'B', aDepartment = '', aBranch = '',
                    aCityAgl = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/CityAgglomeration"),
                    aZone = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Branch Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //New Department F4 help in Branch section
            onValueHelpNewDepartment_forBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerBranchItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnBranchValidate").setVisible(true);
                that.getView().byId("idBtnBranchSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Department",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/DeptBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Position as initial
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRep", '');
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        var spath = Path.split("/")[1],
                            sOfficerAwardFlag = that.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                            sItems = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel('OfficerBranchItemModel').getData();

                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/EditPosition", true); //New Position F4 Enable

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'D', aDepartment = '',
                    aCityAgl = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/CityAgglomeration"),
                    aBranch = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        debugger;
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Department Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    debugger;
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                    // oValueHelpDialog.setTokens(this.getView().byId("idSelPernr").getTokens()); //setting of not token req. as user may not click confirm button
                                    // oValueHelpDialog.update(); //refresh the table with selected values post filter

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //New Position F4 help for Branch section
            onValueHelpNewPosition_forBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerBranchItemModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                that.getView().byId("idBtnBranchValidate").setVisible(true);
                that.getView().byId("idBtnBranchSubmit").setVisible(false);
                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Position",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    // stretch: sap.ui.Device.system.phone,
                    resizable: true,
                    draggable: true,
                    contentWidth: "200px",
                    ok: function (oControlEvent) {
                        // var aTokens = oControlEvent.getParameter("tokens");
                        // this.getView().byId("idSelPernr").setTokens(aTokens);
                        // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        // that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);
                        that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").replace(/\(\d+\)\s*$/, ''));

                        oValueHelpDialog.close();
                    }.bind(this),

                    cancel: function (oControlEvent) {
                        oValueHelpDialog.close();
                    },

                    afterClose: function () {
                        oValueHelpDialog.destroy();
                    }
                });
                var oColModel = new sap.ui.model.json.JSONModel();
                oColModel.setData({
                    cols: [{
                        label: "Branch",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'S',
                    aCityAgl = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/CityAgglomeration"),
                    aDepartment = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/DeptBfRep"),
                    aBranch = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                    aRefTO = that.getView().byId("idOfficerCreateMassTOBranchTable").getModel("OfficerBranchItemModel").getProperty(Path + "/RefTransferOrder");

                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/Valuehelp", {
                    method: "GET",
                    urlParameters: {
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        CityAgl: aCityAgl,
                        RefTO: aRefTO
                    },

                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var json_zone = new sap.ui.model.json.JSONModel(oData);
                        oValueHelpDialog.getTable().setModel(json_zone);
                        oValueHelpDialog.getTable().bindAggregation("rows", {
                            path: "/results",
                            template: oValueHelpDialog.getTable().getModel("columns")
                        });

                    }.bind(this),

                    error: function (oError) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this)

                });

                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    filterBarExpanded: false,
                    showGoOnFB: false,
                    searchEnabled: true,
                    showFilterConfiguration: false,
                    useToolbar: true
                });
                if (oFilterBar.setBasicSearch) {
                    oFilterBar.setBasicSearch(new sap.m.SearchField({
                        showSearchButton: true,
                        placeholder: "Search With Position Description",
                        search: function (event) {
                            aSearch = event.getSource().getValue();
                            var oBackEndModel = this.getOwnerComponent().getModel();
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/Valuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    CityAgl: aCityAgl,
                                    RefTO: aRefTO
                                },

                                success: function (oData, response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    var json_zone = new sap.ui.model.json.JSONModel(oData);
                                    oValueHelpDialog.getTable().setModel(json_zone);
                                    oValueHelpDialog.getTable().bindAggregation("rows", {
                                        path: "/results",
                                        template: oValueHelpDialog.getTable().getModel("columns")
                                    });

                                }.bind(this),

                                error: function (oError) {
                                    sap.ui.core.BusyIndicator.hide();
                                }.bind(this)

                            });

                        }.bind(this)

                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //Validate or Submit Button for Branch section
            onPressBranchSubmit: function (oEvent) {
                var oHeadBranchData = {}, aItemBranchData = [], aSelectedItemBranchData = [], sStatus;

                oHeadBranchData.Pernr = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Pernr");
                oHeadBranchData.Name = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Name");
                oHeadBranchData.BranchCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchCode");
                oHeadBranchData.BranchText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/BranchText");
                oHeadBranchData.ZoneCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneCode");
                oHeadBranchData.ZoneText = this.getView().getModel("IntraTransferLocalMDL").getProperty("/ZoneText");
                oHeadBranchData.CadreCode = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreCode");
                oHeadBranchData.CadreDesignation = this.getView().getModel("IntraTransferLocalMDL").getProperty("/CadreDesignation");
                oHeadBranchData.Error = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Error");
                // oHeadBranchData.PernrList = sFinalTokens;
                oHeadBranchData.Message = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Message");
                oHeadBranchData.OfficerAwardFlag = this.getView().getModel("IntraTransferLocalMDL").getProperty("/OfficerAwardFlag");
                oHeadBranchData.Represent = this.getView().getModel("IntraTransferLocalMDL").getProperty("/Represent");
                oHeadBranchData.SuccessAll = this.getView().getModel("IntraTransferLocalMDL").getProperty("/SuccessAll");
                oHeadBranchData.SecondTO = 'X'; //In case of Branch section

                //Item Data
                aItemBranchData = this.getView().byId("idOfficerCreateMassTOBranchTable").getModel('OfficerBranchItemModel').getData();
                var aIndices = this.byId("idOfficerCreateMassTOBranchTable").getSelectedIndices();
                var aMsg;
                if (aIndices.length < 1) {
                    aMsg = "Please select item(s) from table to continue.";
                    MessageBox.warning(aMsg, {
                        title: "Information"
                    });
                    return;
                } else {
                    //logic for selected items from table
                    for (var i = 0; i < aIndices.length; i++) {
                        aSelectedItemBranchData.push(aItemBranchData[aIndices[i]]);
                    }
                }
                oHeadBranchData.ItemSet = aSelectedItemBranchData;

                //Attachments
                var oUploadCollection = this.getView().byId("UploadCollection_forBranch"),
                    AttLength = oUploadCollection.getItems().length;
                if (AttLength > 0) {
                    var oModel = this.getView().getModel("ProjectData");
                    var oModelData = oModel.getData();
                    var aFinalAttachArray = [];
                    var aAttachObj = {
                        Pernr: this.getView().getModel("IntraTransferLocalMDL").getProperty("/Pernr"),
                        RequestId: '',
                        FileName: oModelData.Attachments[0].Fname,
                        Value: oModelData.Attachments[0].Fdata,
                        MimeType: oModelData.Attachments[0].Ftype
                    };
                    aFinalAttachArray.push(aAttachObj);

                    oHeadBranchData.AttachmentSet = aFinalAttachArray;
                } else {
                    var msg = "Signature is mandatory";
                    // MessageBox.warning(msg, {
                    //     title: "Information"
                    // });
                    // return;
                }

                if (oEvent.getParameters().id.includes("BranchSubmit")) {
                    sStatus = "Submit";
                } else if (oEvent.getParameters().id.includes("BranchValidate")) {
                    sStatus = "Validate";
                }

                //Validate
                if (sStatus == "Validate") {
                    oHeadBranchData.InputFlag = "V";
                }

                //Submit
                if (sStatus == "Submit") {
                    oHeadBranchData.InputFlag = "S";
                }

                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/HeaderSet", oHeadBranchData, {
                    success: jQuery.proxy(this._fvalidateBranchSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });

            },

            _fvalidateBranchSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                if (oData.Message !== "") {
                    that.getView().byId("idtableTextBranch").setVisible(true);
                    that.getView().byId("idtableTextBranch").setText(oData.Message);
                }

                // if (oData.InputFlag == "V") { //Validate
                //Re-Binding Head Data
                that.getView().getModel("IntraTransferLocalMDL").setData(oData);

                //Re-Binding Items Table
                that._fGetSegButtonBranchSuccess(oData);
                // }

                if (oData.InputFlag == "S" && oData.SuccessAll == "S") { //Submit
                    sap.m.MessageBox.success("Transfer Order(s) validated successfully.", {
                        title: "Success",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                // that.getView().byId("ObjectPageLayout").setSelectedSection(that.getView().byId("ObjectPageSectionHistory"));
                            }
                        }

                    });
                    that.clearData_forBranch();
                }

            }

        });
    });
