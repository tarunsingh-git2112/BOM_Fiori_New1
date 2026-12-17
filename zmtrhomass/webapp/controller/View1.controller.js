sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "zmtrhomass/model/formatter",
    "sap/m/UploadCollectionParameter",
    'sap/m/Dialog',
    'sap/m/Button',
    'sap/m/ButtonType',
    'sap/m/Text',
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/export/Spreadsheet"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, ValueHelpDialog, JSONModel, DateFormat, MessageBox, MessageToast, formatter, UploadCollectionParameter, Dialog, Button, ButtonType, Text, Filter, FilterOperator, Spreadsheet) {
        "use strict";
        var that, HOTransferLocalMDL, sPernr, aSearch, aField, aFlag, aDepartment, aBranch, aZone, aPernr, aRequestId, aHOTransferInput = {}, aHOTransferRequestInput = {}, sFinalTokens, OfficerItemModel, OfficerRequestItemModel, Path, oServiceModel, excelContent = [], HOTransferHistoryMDL;
        return Controller.extend("zmtrhomass.controller.View1", {

            onInit: function () {
                that = this;
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("idOfficer").setVisible(false);
                    this.getView().byId("idOfficer_Request").setVisible(false);
                    this.getView().byId("idAward").setVisible(false);
                    this.getView().byId("idAward_Request").setVisible(false);
                    this.getView().byId("idBtnRequestValidate").setVisible(false);
                    this.getView().byId("idBtnRequestSubmit").setVisible(false);
                    this.getView().byId("idBtnCancel").setVisible(false);
                    this.getView().byId("idBtnValidate").setVisible(false);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    return;
                }
                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel();

                //Local Model
                HOTransferLocalMDL = new JSONModel();
                this.getView().setModel(HOTransferLocalMDL, "HOTransferLocalMDL");
                HOTransferLocalMDL.setSizeLimit("10000");

                HOTransferHistoryMDL = new JSONModel();
                this.getView().setModel(HOTransferHistoryMDL, "HOTransferHistoryMDL");
                HOTransferHistoryMDL.setSizeLimit("10000");

                //Officer Item Table
                var sEmptyUC = [];
                OfficerItemModel = new JSONModel([]);
                OfficerItemModel.setData(sEmptyUC);
                this.getView().setModel(OfficerItemModel, "OfficerItemModel");

                //Officer Request Item Table
                var sEmptyUC = [];
                OfficerRequestItemModel = new JSONModel([]);
                OfficerRequestItemModel.setData(sEmptyUC);
                this.getView().setModel(OfficerRequestItemModel, "OfficerRequestItemModel");

                if (sap.ushell) {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    if (fnGetuser !== "DEFAULT_USER") {
                        sPernr = fnGetuser.substring(2, 7);
                    }
                    else {
                        // sPernr = "20490";
                        sPernr = "14295";
                        // "25265";
                    }
                }
                else {
                    // sPernr = "20490";
                    sPernr = "14295";
                }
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

                // this.getView().getModel("HOTransferLocalMDL").setProperty("/OfficerAwardFlag", 'O');

            },

            _fGetHeaderSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                debugger;
                if (oData.Error === "") {
                    that.getView().getModel("HOTransferLocalMDL").setData(oData);
                    // that.getView().getModel("HOTransferLocalMDL").setProperty("/OfficerAwardFlag", 'O');

                    var sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    //Officer/Awards - Columns Visibility
                    if (sOfficerAwardFlag == "O") {
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/AwardVisible", false);
                    } else if (sOfficerAwardFlag == "A") {
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/AwardVisible", true);
                    }
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", false);
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);


                    //Show Submit/Validate button
                    // if (oData.SuccessAll == "S") {
                    //     that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", false);
                    //     that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", true);
                    // } else {
                    //     that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                    //     that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                    // }



                } else {
                    // this.getView().getModel("RotationModel").setProperty("/", []);
                    sap.m.MessageBox.error(oData.Error);
                    this.getView().byId("ObjectPageSection1").setVisible(false);
                    this.getView().byId("ObjectPageSectionHistory").setVisible(false);
                    this.getView().byId("ObjectPageSectionFirst").setVisible(false);
                    this.getView().byId("idBtnValidate").setVisible(false);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                }



            },

            _fBackEndInvocationError: function (oData, response) {
                debugger;
                sap.ui.core.BusyIndicator.hide();
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitEnable", true);
                var sMsg;
                // if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                //     sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                // } else {
                //     sMsg = oData.responseText;
                // }

                sap.m.MessageBox.error(JSON.parse(oData.responseText).error.message.value);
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
                aSearch = '', aField = 'P', aDepartment = '', aBranch = '', aZone = '', aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                oValueHelpDialog.getTable().setEnableSelectAll(false);
                oValueHelpDialog.getTable().setMinAutoRowCount(6);
                // oValueHelpDialog.getTable().setVisibleRowCountMode("Fixed");
                // oValueHelpDialog.getTable().setThreshold(6);
                // oValueHelpDialog.getTable().setVisibleRowCount(6);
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
                        Zone: aZone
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
                                    Zone: aZone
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
                debugger;
                var sTokens = this.getView().byId("idSelPernr").getTokens(),
                    sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                debugger;
                sap.ui.core.BusyIndicator.hide();
                if (oData.Message !== "") {
                    this.getView().byId("idtableText").setVisible(true);
                    this.getView().byId("idtableText").setText(oData.Message);
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", oData.ItemSet.results.length);
                    that.getView().getModel("OfficerItemModel").setData(oData.ItemSet.results);
                    that.getView().getModel("OfficerItemModel").updateBindings();
                }

                //make columns non-editable initially - New Branch, New Dept, New Position
                // for (var i = 0; i <= oData.ItemSet.results.length - 1; i++ ) {
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[9].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[10].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[11].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty("/" + i + "/ManualTransfer", 'No');
                // }

                //Fix first column of table
                that.getView().byId("idOfficerCreateMassTOTable").setFixedColumnCount(3);

                //Show Submit/Validate button
                if (oData.SuccessAll == "S") {
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", false);
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", true);
                } else {
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                }

            },

            //Officer Award Segmented Button
            _onOfficerAwardPress: function () {
                debugger;

                var sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
                this.getView().byId("idSelPernr").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                this.getView().getModel("OfficerItemModel").setData([]);
                this.getView().getModel("OfficerItemModel").refresh();
                that.getView().getModel("OfficerItemModel").updateBindings();
                var oUploadCollection = this.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];

                //Officer/Awards - Columns Visibility

                aHOTransferInput.InputFlag = "T";
                aHOTransferInput.OfficerAwardFlag = "A";
                var a = [];
                aHOTransferInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show();

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferInput, {
                    success: jQuery.proxy(this._fGetSegButtonSuccess, this),
                    error: jQuery.proxy(this._fGetSegButtonError, this)
                });
                //Submit/Validate visible
                that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);

            },
            _onOfficerOfficePress: function () {
                debugger;
                var sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
                this.getView().byId("idSelPernr").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                this.getView().getModel("OfficerItemModel").setData([]);
                this.getView().getModel("OfficerItemModel").refresh();
                that.getView().getModel("OfficerItemModel").updateBindings();
                var oUploadCollection = this.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];

                //Officer/Awards - Columns Visibility

                aHOTransferInput.InputFlag = "T";
                aHOTransferInput.OfficerAwardFlag = "O";
                var a = [];
                aHOTransferInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show();

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferInput, {
                    success: jQuery.proxy(this._fGetSegButtonSuccess, this),
                    error: jQuery.proxy(this._fGetSegButtonError, this)
                });
                //Submit/Validate visible
                that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);

            },
            _fGetSegButtonSuccess: function (oData) {
                debugger;
                sap.ui.core.BusyIndicator.hide();
                if (oData.OfficerAwardFlag === "A") {

                    if (oData.Error !== "") {
                        sap.m.MessageBox.error(oData.Error);
                        that.getView().byId("UploadCollection").setVisible(false);
                        that.getView().byId("idMessageupload").setVisible(false);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(false);
                        that.getView().byId("idSelPernr").setVisible(false);
                        that.getView().byId("idGoButton").setVisible(false);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", false);
                        that.getView().byId("idAward").setType("Emphasized");
                        that.getView().byId("idOfficer").setType("Ghost");
                    } else {
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/AwardVisible", true);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                        that.getView().byId("UploadCollection").setVisible(true);
                        that.getView().byId("idMessageupload").setVisible(true);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(true);
                        that.getView().byId("idSelPernr").setVisible(true);
                        that.getView().byId("idGoButton").setVisible(true);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/OfficerAwardFlag", "A");
                        that.getView().byId("idAward").setType("Emphasized");
                        that.getView().byId("idOfficer").setType("Ghost");
                    }


                } else if (oData.OfficerAwardFlag === "O") {
                    if (oData.Error !== "") {
                        sap.m.MessageBox.error(oData.Error);
                        that.getView().byId("UploadCollection").setVisible(false);
                        that.getView().byId("idMessageupload").setVisible(false);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(false);
                        that.getView().byId("idSelPernr").setVisible(false);
                        that.getView().byId("idGoButton").setVisible(false);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", false);
                        that.getView().byId("idOfficer").setType("Emphasized");
                        that.getView().byId("idAward").setType("Ghost");
                    } else {
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/AwardVisible", false);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                        that.getView().byId("UploadCollection").setVisible(true);
                        that.getView().byId("idMessageupload").setVisible(true);
                        that.getView().byId("idOfficerCreateMassTOTable").setVisible(true);
                        that.getView().byId("idSelPernr").setVisible(true);
                        that.getView().byId("idGoButton").setVisible(true);
                        that.getView().getModel("HOTransferLocalMDL").setProperty("/OfficerAwardFlag", "O");
                        that.getView().byId("idOfficer").setType("Emphasized");
                        that.getView().byId("idAward").setType("Ghost");

                    }


                }
            },
            _fGetSegButtonError: function () {
                sap.ui.core.BusyIndicator.hide();
            },

            //New Zone - F4 Help
            onValueHelpNewZone: function (oEvent) {
                // Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                that.getView().byId("idBtnRequestValidate").setVisible(true);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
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

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Branch, Dept, Position as initial
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRepText", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Branch F4 editable logic
                        // var spath = Path.split("/")[1],
                        //     sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                        //     sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        // if (sOfficerAwardFlag == "O") { //Officer
                        //     if (sItems[spath].PERSK == "G1" || sItems[spath].PERSK == "G2" || sItems[spath].PERSK == "G3") {
                        //         that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", false); //New Branch F4 Disable
                        //         that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditDepartment", true); //New Department F4 Enable
                        //     } else if (sItems[spath].PERSK == "G4" || sItems[spath].PERSK == "G5" || sItems[spath].PERSK == "G6" || sItems[spath].PERSK == "G7" || sItems[spath].PERSK == "G8") {
                        //         that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                        //     } else if (sItems[spath].PERSK == "") {
                        //         that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                        //     }
                        // } else if (sOfficerAwardFlag == "A") { //Award Staff
                        //     debugger;
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                        // }
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditCity", true); // New Branch F4 Enable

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
                aSearch = '', aField = 'Z', aDepartment = '', aBranch = '', aZone = '', aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                        Zone: aZone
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
                                    Zone: aZone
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

            //New Branch F4 Help
            onValueHelpNewBranch: function (oEvent) {
                // Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                that.getView().byId("idBtnRequestValidate").setVisible(true);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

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
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Dept, Position as initial
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        // var spath = Path.split("/")[1],
                        //     sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                        //     sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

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
                    aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                        Zone: aZone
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
                                    Zone: aZone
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
                // Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                that.getView().byId("idBtnRequestValidate").setVisible(true);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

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
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        //making Position as initial
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');

                        //making New Dept F4 editable logic
                        // var spath = Path.split("/")[1],
                        //     sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                        //     sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditPosition", true); //New Position F4 Enable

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
                    aBranch = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                        Zone: aZone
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
                                    Zone: aZone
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
                // Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                that.getView().byId("idBtnRequestValidate").setVisible(true);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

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
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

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
                    aDepartment = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/DeptBfRep"),
                    aBranch = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZbranchBfRep"),
                    aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                        Zone: aZone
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
                                    Zone: aZone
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

            //City Agglomeration F4 Help
            onValueHelpCityAgglomeration: function (oEvent) {
                // Path = oEvent.getSource().getBindingContext("OfficerItemModel").getPath();
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                that.getView().byId("idBtnRequestValidate").setVisible(true);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

                this.aKeys = ["CODE"];
                this.aDescr = ["TEXT"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select City",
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

                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
                        that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/CityAgglomeration", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                        // if(oControlEvent.getParameters("tokens").tokens[0].getProperty("text") === ""){
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", true); //New Branch F4 Disable

                        // }else{
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditBranch", false); //New Branch F4 Disable
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditDepartment", true); //New Branch F4 Disable
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/EditPosition", true); //New Branch F4 Disable
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRep", '');
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRepText", '');
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRepText", '');
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", '');
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRep", '');
                        //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/DeptBfRep", '');
                        // }

                        //making New Dept F4 editable logic
                        // var spath = Path.split("/")[1],
                        //     sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                        //     sItems = that.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();

                        // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/ZbranchBfRepText", ''); //New Branch F4 Disable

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
                        label: "City Code",
                        template: "CODE"
                    }, {
                        label: "Description",
                        template: "TEXT"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");

                var oBackEndModel = this.getOwnerComponent().getModel();
                aSearch = '', aField = 'C',
                    aDepartment = '',
                    aBranch = '',
                    aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                    aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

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
                        Zone: aZone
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
                        placeholder: "Search With City Description",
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
                                    Zone: aZone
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
                oHeadData.Pernr = this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr");
                oHeadData.Name = this.getView().getModel("HOTransferLocalMDL").getProperty("/Name");
                oHeadData.BranchCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchCode");
                oHeadData.BranchText = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchText");
                oHeadData.ZoneCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneCode");
                oHeadData.ZoneText = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneText");
                oHeadData.CadreCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreCode");
                oHeadData.CadreDesignation = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreDesignation");
                oHeadData.Error = this.getView().getModel("HOTransferLocalMDL").getProperty("/Error");
                oHeadData.PernrList = sFinalTokens;
                oHeadData.Message = this.getView().getModel("HOTransferLocalMDL").getProperty("/Message");
                oHeadData.OfficerAwardFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
                oHeadData.Requestor = this.getView().getModel("HOTransferLocalMDL").getProperty("/Requestor");
                oHeadData.SuccessAll = this.getView().getModel("HOTransferLocalMDL").getProperty("/SuccessAll");

                //Item Data
                aItemData = this.getView().byId("idOfficerCreateMassTOTable").getModel('OfficerItemModel').getData();
                oHeadData.ItemSet = aItemData;

                if (oEvent.getParameters().id.includes("Submit")) {
                    sStatus = "Submit";
                } else if (oEvent.getParameters().id.includes("Validate")) {
                    sStatus = "Validate";
                }

                //Validate
                if (sStatus == "Validate") {
                    oHeadData.InputFlag = "V";
                    var oUploadCollection = this.getView().byId("UploadCollection"),
                        AttLength = oUploadCollection.getItems().length;
                    if (AttLength > 0) {
                        var oModel = this.getView().getModel("ProjectData");
                        var oModelData = oModel.getData();
                        var aFinalAttachArray = [];
                        var aAttachObj = {
                            Pernr: this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr"),
                            RequestId: '',
                            FileName: oModelData.Attachments[0].Fname,
                            Value: oModelData.Attachments[0].Fdata,
                            MimeType: oModelData.Attachments[0].Ftype
                        };
                        aFinalAttachArray.push(aAttachObj);

                        oHeadData.AttachmentSet = aFinalAttachArray;
                    } else {
                        var msg = "Signature is mandatory";
                        MessageBox.warning(msg, {
                            title: "Information"
                        });
                        return;
                    }

                }

                //Submit
                if (sStatus == "Submit") {
                    oHeadData.InputFlag = "S";

                    //Attachments
                    var oUploadCollection = this.getView().byId("UploadCollection"),
                        AttLength = oUploadCollection.getItems().length;
                    if (AttLength > 0) {
                        var oModel = this.getView().getModel("ProjectData");
                        var oModelData = oModel.getData();
                        var aFinalAttachArray = [];
                        var aAttachObj = {
                            Pernr: this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr"),
                            RequestId: '',
                            FileName: oModelData.Attachments[0].Fname,
                            Value: oModelData.Attachments[0].Fdata,
                            MimeType: oModelData.Attachments[0].Ftype
                        };
                        aFinalAttachArray.push(aAttachObj);

                        oHeadData.AttachmentSet = aFinalAttachArray;
                    } else {
                        var msg = "Attachment is mandatory";
                        MessageBox.warning(msg, {
                            title: "Information"
                        });
                        return;
                    }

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
                    this.getView().byId("idtableText").setVisible(true);
                    this.getView().byId("idtableText").setText(oData.Message)
                }

                // if (oData.InputFlag == "V") { //Validate
                //Re-Binding Head Data
                that._fGetHeaderSuccess(oData);

                //Re-Binding Items Table
                that._fGetOfficerItemSuccess(oData);
                // }

                if (oData.InputFlag == "S" && oData.SuccessAll == "S") { //Submit
                    sap.m.MessageBox.success("Transfer Order has been initiated successfully.", {
                        title: "Success",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                that.onPressCancel();
                                that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);

                                that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                            }
                        }

                    });
                    that.clearData();
                }


            },
            onPressCancel: function () {
                that.getView().byId("ObjectPageLayout").setSelectedSection(that.getView().byId("ObjectPageSectionHistory"));
            },

            clearData: function () {
                this.getView().byId("idSelPernr").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                this.getView().getModel("OfficerItemModel").setData([]);
                this.getView().getModel("OfficerItemModel").refresh();
                that.getView().getModel("OfficerItemModel").updateBindings();

                var oUploadCollection = this.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            onChangeSection: function (oEvent) {
                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionHistory") === true) {
                    var historyaHOTransferInput = {};
                    historyaHOTransferInput.Pernr = sPernr;
                    historyaHOTransferInput.InputFlag = "H";

                    //Hiding Buttons
                    that.getView().byId("idDownloadTemplate").setVisible(false);
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnRequestValidate").setVisible(false);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                    this.getView().byId("idClaimHistoryTable").removeSelections();

                    historyaHOTransferInput.OfficerAwardFlag = "O";

                    var a = [];
                    historyaHOTransferInput.ItemSet = a;
                    historyaHOTransferInput.HistorySet = a;

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.create(
                        "/HeaderSet", historyaHOTransferInput, {
                        success: jQuery.proxy(this._fGetHistorySuccess, this),
                        error: jQuery.proxy(this._fHistoryBackEndInvocationError, this)
                    });

                }

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionFirst") === true) { //Create Mass TO
                    this.clearData();
                    that.getView().byId("idSelPernr").setVisible(false);
                    that.getView().byId("idGoButton").setVisible(false);
                    that.getView().byId("idOfficerCreateMassTOTable").setVisible(false);
                    that.getView().byId("idMessageupload").setVisible(false);
                    that.getView().byId("UploadCollection").setVisible(false);
                    that.getView().byId("idDownloadTemplate").setVisible(false);
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnRequestValidate").setVisible(false);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                }

                if (oEvent.getSource().getSelectedSection().includes("ObjectPageSectionRequest") === true) { //Request TO
                    this.clearData_forRequest();
                    // that.getView().byId("idSelPernr_Request").setVisible(false);
                    // that.getView().byId("idGoButton_Request").setVisible(false);
                    that.getView().byId("idfileUploader").setVisible(false);
                    that.getView().byId("idOfficerCreateMassTORequestTable").setVisible(false);
                    that.getView().byId("idDownloadTemplate_Table").setVisible(false);
                    that.getView().byId("idMessageupload_forRequest").setVisible(false);
                    that.getView().byId("UploadCollection_forRequest").setVisible(false);
                    that.getView().byId("idDownloadTemplate").setVisible(false);
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnRequestValidate").setVisible(false);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    that.getView().byId("idBtnCancel").setVisible(false);
                }

            },
            _fGetHistorySuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                debugger;
                that.getView().getModel("HOTransferHistoryMDL").setData(oData.HistorySet);


            },
            _fHistoryBackEndInvocationError: function (error) {
                sap.ui.core.BusyIndicator.hide();
                debugger;
            },

            //Selction of item to cancel - For History
            onSelectionHistoryItemCancel: function (oEvent) {
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelPfNo", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().Pernr);
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelReqID", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().RequestId);
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelProcessedDate", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ProcessedDate);
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelApprovalDate", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ApprovalDate);
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelType", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().Type);
                this.getView().getModel("HOTransferLocalMDL").setProperty("/SelReqStatus", oEvent.getParameters("selectedItem").listItem.getBindingContext("HOTransferHistoryMDL").getObject().ReqStatus);

                var sReqStatus = this.getView().getModel("HOTransferLocalMDL").getProperty("/SelReqStatus");
                if (sReqStatus == "R" || sReqStatus == "A") {
                    this.getView().byId("idBtnCancel").setVisible(false);
                } else {
                    this.getView().byId("idBtnCancel").setVisible(true);
                }

            },

            //Cancel button - For History
            onPressCancelBtn: function () {
                var dialog = new Dialog({
                    title: 'Confirmation',
                    type: 'Message',
                    content: new Text({ text: 'Are you sure you want to cancel the request?' }),
                    beginButton: new Button({
                        type: ButtonType.Emphasized,
                        text: 'Submit',
                        press: function () {
                            var historyCancelHOTransferInput = {},
                                sPfNo = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelPfNo"),
                                sReqId = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelReqID"),
                                sProcessedDate = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelProcessedDate"),
                                sApprovalDate = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelApprovalDate"),
                                sType = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelType"),
                                sReqStatus = that.getView().getModel("HOTransferLocalMDL").getProperty("/SelReqStatus");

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

                var sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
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

                    bhistoryaHOTransferInput.OfficerAwardFlag = "O";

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

            clearData_forRequest: function () {
                that.getView().byId("idSelPernr_Request").setTokens([]); //clearing selected Pernr List
                that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", 0); //setting count of items table as initial                //refreshing items table
                that.getView().getModel("OfficerRequestItemModel").setData([]);
                that.getView().getModel("OfficerRequestItemModel").refresh();
                that.getView().getModel("OfficerRequestItemModel").updateBindings();

                that.getView().byId("idtableTextRequest").setText("");

                var oUploadCollection = this.getView().byId("UploadCollection_forRequest");
                oUploadCollection.removeAllItems();
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            //Officer/Award button for Request
            _onOfficerAwardRequestPress: function (oEvent) {
                this.clearData_forRequest();

                that.getView().byId("idBtnRequestValidate").setVisible(false);
                that.getView().byId("idBtnRequestSubmit").setVisible(false);

                if (oEvent.getParameters().id.includes("Officer")) { //officer
                    aHOTransferRequestInput.OfficerAwardFlag = "O";
                    that.getView().byId("idOfficer_Request").setType("Emphasized");
                    that.getView().byId("idAward_Request").setType("Ghost");
                } else if (oEvent.getParameters().id.includes("Award")) { //Award
                    aHOTransferRequestInput.OfficerAwardFlag = "A";
                    that.getView().byId("idOfficer_Request").setType("Ghost");
                    that.getView().byId("idAward_Request").setType("Emphasized");
                }

                aHOTransferRequestInput.InputFlag = "I";
                // aHOTransferRequestInput.Requestor = "R";
                aHOTransferRequestInput.Requestor = this.getView().getModel("HOTransferLocalMDL").getProperty("/Requestor");

                aHOTransferRequestInput.BranchCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchCode");
                aHOTransferRequestInput.BranchText = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchText");
                aHOTransferRequestInput.ZoneCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneCode");
                aHOTransferRequestInput.ZoneText = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneText");
                aHOTransferRequestInput.CadreCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreCode");
                aHOTransferRequestInput.CadreDesignation = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreDesignation");
                aHOTransferRequestInput.Error = this.getView().getModel("HOTransferLocalMDL").getProperty("/Error");
                aHOTransferRequestInput.Message = this.getView().getModel("HOTransferLocalMDL").getProperty("/Message");
                aHOTransferRequestInput.Name = this.getView().getModel("HOTransferLocalMDL").getProperty("/Name");
                aHOTransferRequestInput.Pernr = this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr");
                aHOTransferRequestInput.PernrList = '';
                // aHOTransferRequestInput.Represent = this.getView().getModel("HOTransferLocalMDL").getProperty("/Represent");;
                aHOTransferRequestInput.SuccessAll = this.getView().getModel("HOTransferLocalMDL").getProperty("/SuccessAll");;

                var a = [];
                aHOTransferRequestInput.ItemSet = a;

                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.create(
                    "/HeaderSet", aHOTransferRequestInput, {
                    success: jQuery.proxy(this._fGetSegButtonRequestSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });

            },

            _fGetSegButtonRequestSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("HOTransferLocalMDL").setData(oData);

                if (oData.OfficerAwardFlag == "O" || oData.OfficerAwardFlag == "A") {
                    if (oData.Error !== "") {
                        sap.m.MessageBox.error(oData.Error);
                        // that.getView().byId("idSelPernr_Request").setVisible(false);
                        // that.getView().byId("idGoButton_Request").setVisible(false);
                        that.getView().byId("idfileUploader").setVisible(false);
                        that.getView().byId("idOfficerCreateMassTORequestTable").setVisible(false);
                        that.getView().byId("idDownloadTemplate_Table").setVisible(false);
                        that.getView().byId("idMessageupload_forRequest").setVisible(false);
                        that.getView().byId("UploadCollection_forRequest").setVisible(false);
                        that.getView().byId("idDownloadTemplate").setVisible(false);
                        that.getView().byId("idBtnRequestValidate").setVisible(false);
                        that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    } else {
                        // that.getView().byId("idSelPernr_Request").setVisible(true);
                        // that.getView().byId("idGoButton_Request").setVisible(true);
                        that.getView().byId("idfileUploader").setVisible(true);
                        that.getView().byId("idOfficerCreateMassTORequestTable").setVisible(true);
                        that.getView().byId("idDownloadTemplate_Table").setVisible(true);
                        that.getView().byId("idMessageupload_forRequest").setVisible(true);
                        that.getView().byId("UploadCollection_forRequest").setVisible(true);
                        that.getView().byId("idDownloadTemplate").setVisible(true);
                        that.getView().byId("idBtnRequestValidate").setVisible(true);
                        that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    }
                }

                if (oData.OfficerAwardFlag == "O") {
                    that.getView().byId("idColumnCityAgglomeration_forRequest").setVisible(false);
                    that.getView().byId("idColumnDeploymentAllowance_forRequest").setVisible(false);
                } else if (oData.OfficerAwardFlag == "A") {
                    that.getView().byId("idColumnCityAgglomeration_forRequest").setVisible(true);
                    that.getView().byId("idColumnDeploymentAllowance_forRequest").setVisible(true);
                }

                that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", oData.ItemSet.results.length);

                if (oData.Message !== "") {
                    that.getView().byId("idtableTextRequest").setVisible(true);
                    that.getView().byId("idtableTextRequest").setText(oData.Message);
                }

                that.getView().getModel("OfficerRequestItemModel").setData(oData.ItemSet.results);
                that.getView().getModel("OfficerRequestItemModel").updateBindings();

                //Fix first column of table
                that.getView().byId("idOfficerCreateMassTORequestTable").setFixedColumnCount(3);

                //Show Submit/Validate button
                if (oData.SuccessAll == "S") {
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    that.getView().byId("idBtnRequestValidate").setVisible(false);
                    that.getView().byId("idBtnRequestSubmit").setVisible(true);
                } else {
                    that.getView().byId("idBtnValidate").setVisible(false);
                    that.getView().byId("idBtnSubmit").setVisible(false);
                    if (oData.Error !== "") {
                        that.getView().byId("idBtnRequestValidate").setVisible(false);
                    } else {
                        that.getView().byId("idBtnRequestValidate").setVisible(true);
                    }
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                }

            },

            //F4 help for Pernr List - Request screen
            onValueHelpPernrRequest: function (oEvent) {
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
                        this.getView().byId("idSelPernr_Request").setTokens(aTokens);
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
                aSearch = '', aField = 'P', aDepartment = '', aBranch = '', aZone = '', aPernr = '', aRequestId = '',
                    aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                oValueHelpDialog.getTable().setEnableSelectAll(false);
                oValueHelpDialog.getTable().setMinAutoRowCount(6);
                // oValueHelpDialog.getTable().setVisibleRowCountMode("Fixed");
                // oValueHelpDialog.getTable().setThreshold(6);
                // oValueHelpDialog.getTable().setVisibleRowCount(6);
                sap.ui.core.BusyIndicator.show();

                oBackEndModel.callFunction(
                    "/RValuehelp", {
                    method: "GET",
                    urlParameters: {
                        Department: aDepartment,
                        Branch: aBranch,
                        Zone: aZone,
                        Flag: aFlag,
                        Field: aField,
                        Search: aSearch,
                        Pernr: aPernr,
                        RequestId: aRequestId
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
                        oValueHelpDialog.setTokens(this.getView().byId("idSelPernr_Request").getTokens()); //remember selection of selected pernr's from screen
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
                            sap.ui.core.BusyIndicator.show();

                            oBackEndModel.callFunction(
                                "/RValuehelp", {
                                method: "GET",
                                urlParameters: {
                                    Department: aDepartment,
                                    Branch: aBranch,
                                    Zone: aZone,
                                    Flag: aFlag,
                                    Field: aField,
                                    Search: aSearch,
                                    Pernr: aPernr,
                                    RequestId: aRequestId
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

            //Go Button - Request Screen
            onPressRequestGo: function () {
                var sTokens = this.getView().byId("idSelPernr_Request").getTokens(),
                    sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                if (sTokens.length > 0) {
                    for (var i = 0; i <= sTokens.length - 1; i++) {
                        if (i == 0) {
                            sFinalTokens = sTokens[i].getKey();
                        } else {
                            sFinalTokens = sFinalTokens + "," + sTokens[i].getKey();
                        }
                    }

                    if (sOfficerAwardFlag == "O") {
                        aHOTransferRequestInput.OfficerAwardFlag = "O";
                    } else if (sOfficerAwardFlag == "A") {
                        aHOTransferRequestInput.OfficerAwardFlag = "A";
                    }

                    // aHOTransferRequestInput.Requestor = "R";
                    aHOTransferRequestInput.Requestor = this.getView().getModel("HOTransferLocalMDL").getProperty("/Requestor");
                    aHOTransferRequestInput.InputFlag = "G";
                    aHOTransferRequestInput.PernrList = sFinalTokens;
                    var a = [];
                    aHOTransferRequestInput.ItemSet = a;

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show(0);

                    oBackEndModel.create(
                        "/HeaderSet", aHOTransferRequestInput, {
                        success: jQuery.proxy(this._fGetOfficerItemRequestSuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError, this)
                    });

                } else {
                    sap.m.MessageBox.error("Please Select PF Number From F4.");
                }

            },

            _fGetOfficerItemRequestSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();

                if (oData.Message !== "") {
                    this.getView().byId("idtableTextRequest").setVisible(true);
                    this.getView().byId("idtableTextRequest").setText(oData.Message);
                    that.getView().getModel("HOTransferLocalMDL").setProperty("/Count", oData.ItemSet.results.length);
                    that.getView().getModel("OfficerRequestItemModel").setData(oData.ItemSet.results);
                    that.getView().getModel("OfficerRequestItemModel").updateBindings();
                }

                //Disable and Enable of columns for Award - (commented as opened All now)
                // if (oData.OfficerAwardFlag == "A") {
                //     that.getView().byId("idNewZone_forRequest").setEditable(false);
                //     that.getView().byId("idNewBranch_forRequest").setEditable(true);
                //     that.getView().byId("idCityAgglomeration_forRequest").setEditable(true);
                // }


                //make columns non-editable initially - New Branch, New Dept, New Position
                // for (var i = 0; i <= oData.ItemSet.results.length - 1; i++ ) {
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[9].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[10].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getRows()[i].getCells()[11].setEditable(false);
                //     that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty("/" + i + "/ManualTransfer", 'No');
                // }

                //Fix first column of table
                that.getView().byId("idOfficerCreateMassTORequestTable").setFixedColumnCount(4);

                //Show Submit/Validate button
                if (oData.SuccessAll == "S") {
                    that.getView().byId("idBtnRequestValidate").setVisible(false);
                    that.getView().byId("idBtnRequestSubmit").setVisible(true);
                } else {
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                }

            },

            //Download Empty Template
            onExportTemplate: function () {
                var aData = {
                    item: [{
                        "Request_ID": "",
                        "PF_NO": "",
                        "New_Branch": "",
                        "New_Zone": "",
                        "New_CityAgglomeration": "",
                        "New_Department": "",
                        "New_Position": "",
                        "Joining_Date": "",
                        "Manual_Transfer": ""
                    }]
                };

                /* create workbook & set props*/
                var wb = {
                    SheetNames: [],
                    Sheets: {}
                };
                wb.Props = {
                    Title: "Excel Template",
                    Author: "Nailesh Kumar"
                };

                /*create sheet data & add to workbook*/
                var ws = XLSX.utils.json_to_sheet(aData.item);
                var ws_name = "Template";
                XLSX.utils.book_append_sheet(wb, ws, ws_name);
                var wbout = XLSX.write(wb, {
                    bookType: 'xlsx',
                    bookSST: true,
                    type: 'binary'
                });
                saveAs(new Blob([this._s2ab(wbout)], {
                    type: "application/octet-stream"
                }), 'SampleTemplate.xlsx');

            },

            _s2ab: function (s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            },

            //upload excel file - Request Screen
            ImportToCSVTemplateTable: function (oEvent) {
                //Supports both Chrome and IE
                // sap.ui.core.BusyIndicator.show(0);
                var f = oEvent.getSource().getFocusDomRef().files[0];
                var reader = new FileReader();

                reader.onload = (function (e) {
                    return function (e) {
                        if (!e) {
                            var strCSV = reader.content;
                        } else {
                            var strCSV = e.target.result;
                        }
                        var workbook = XLSX.read(strCSV, {
                            type: 'binary'
                        });
                        var firstSheetName = workbook.SheetNames[0];
                        var workSheet = workbook.Sheets[firstSheetName];
                        var data = XLSX.utils.sheet_to_json(workSheet);

                        var aFinalWorksheetArray = [],
                            alphaNumericPass = /^[A-Z]{3}[0-9]{19}$/,
                            numericPass = /^[0-9]+$/,
                            // datePass = /^(0[0-9]|1[0-9])\.(0[1-9]|1\d|2\d|3[01])\.(19|20)\d{2}$/;
                            datePass = /^\d{2}\.\d{2}\.\d{4}$/;

                        var alphaNumericPass1 = /^[A-Z]{2}[0-9]{19}$/,
                            numericPass = /^[0-9]+$/,
                            // datePass = /^(0[0-9]|1[0-9])\.(0[1-9]|1\d|2\d|3[01])\.(19|20)\d{2}$/;
                            datePass = /^\d{2}\.\d{2}\.\d{4}$/;

                        //Loop the contents of excel - validate and create payload
                        for (var i = 0; i < data.length; i++) {
                            var sRequest_ID = "", sPF_NO = "", sNew_Branch = "", sNew_Zone = "", sNew_CityAgglomeration = "", sNew_Department = "", sNew_Position = "", sJoining_Date = null, sManual_Transfer = "", sJoining_Date_comp = null;
                            var a = Number(i) + 1,
                                currentRow = a.toString();

                            //Req ID
                            if (data[i].Request_ID) {
                                sRequest_ID = data[i].Request_ID.trim();
                                if (!(sRequest_ID.length <= 25 && (alphaNumericPass.test(sRequest_ID) || alphaNumericPass1.test(sRequest_ID)))) {
                                    // if (!(sRequest_ID.length <= 25 && alphaNumericPass.test(sRequest_ID))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("Request_ID is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //PF No - compulsory field
                            if (data[i].PF_NO) {
                                sPF_NO = (data[i].PF_NO.toString()).trim();
                                if (!(sPF_NO.length <= 8 && numericPass.test(sPF_NO))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("PF_NO is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            } else {
                                sap.ui.core.BusyIndicator.hide();
                                MessageBox.warning("PF_NO is missing at Row " + currentRow, {
                                    title: "Error"
                                });
                                return;
                            }

                            //New Branch
                            if (data[i].New_Branch) {
                                sNew_Branch = (data[i].New_Branch.toString()).trim();
                                if (!(sNew_Branch.length <= 4 && numericPass.test(sNew_Branch))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("New_Branch is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //New Zone
                            if (data[i].New_Zone) {
                                sNew_Zone = (data[i].New_Zone.toString()).trim();
                                if (!(sNew_Zone.length <= 4 && numericPass.test(sNew_Zone))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("New_Zone is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //New City Agglomeration
                            if (data[i].New_CityAgglomeration) {
                                sNew_CityAgglomeration = (data[i].New_CityAgglomeration.toString()).trim();
                                if (!(sNew_CityAgglomeration.length <= 4 && numericPass.test(sNew_CityAgglomeration))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("New_CityAgglomeration is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //New Department
                            if (data[i].New_Department) {
                                sNew_Department = (data[i].New_Department.toString()).trim();
                                if (!(sNew_Department.length <= 8 && numericPass.test(sNew_Department))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("New_Department is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //New Position
                            if (data[i].New_Position) {
                                sNew_Position = (data[i].New_Position.toString()).trim();
                                if (!(sNew_Position.length <= 8 && numericPass.test(sNew_Position))) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("New_Position is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //Joining Date
                            if (data[i].Joining_Date) {
                                sJoining_Date = data[i].Joining_Date.trim();

                                if (datePass.test(sJoining_Date)) {
                                    var sJoining_Date_withTime = sJoining_Date.split('.')[2] + "-" + sJoining_Date.split('.')[1] + "-" + sJoining_Date.split('.')[0] + "T05:30:00",
                                        oFormatDate1 = DateFormat.getDateTimeInstance({
                                            pattern: "yyyy-MM-dd",
                                        });
                                    sJoining_Date_comp = oFormatDate1.parse(sJoining_Date_withTime);
                                } else {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("Joining_Date is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //Manual Transfer
                            if (data[i].Manual_Transfer) {
                                sManual_Transfer = data[i].Manual_Transfer.trim();
                                if (!(sManual_Transfer.toUpperCase() == "YES" || sManual_Transfer.toUpperCase() == "NO")) {
                                    sap.ui.core.BusyIndicator.hide();
                                    MessageBox.warning("Manual_Transfer is invalid at Row " + currentRow, {
                                        title: "Error"
                                    });
                                    return;
                                }
                            }

                            //pushing of successful items
                            var aObj = {
                                RequestId: sRequest_ID,
                                Pernr: sPF_NO,
                                ZbranchBfRep: sNew_Branch,
                                ZzoneBfRep: sNew_Zone,
                                CityAgglomeration: sNew_CityAgglomeration,
                                DeptBfRep: sNew_Department,
                                PlansBfRep: sNew_Position,
                                JoinDate: sJoining_Date_comp,
                                ManualTransfer: sManual_Transfer.toUpperCase()
                            }
                            aFinalWorksheetArray.push(aObj);
                        }

                        //Backend call
                        var vHeadRequestData = {};

                        vHeadRequestData.Pernr = this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr");
                        vHeadRequestData.Name = this.getView().getModel("HOTransferLocalMDL").getProperty("/Name");
                        vHeadRequestData.BranchCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchCode");
                        vHeadRequestData.BranchText = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchText");
                        vHeadRequestData.ZoneCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneCode");
                        vHeadRequestData.ZoneText = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneText");
                        vHeadRequestData.CadreCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreCode");
                        vHeadRequestData.CadreDesignation = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreDesignation");
                        vHeadRequestData.Error = this.getView().getModel("HOTransferLocalMDL").getProperty("/Error");
                        vHeadRequestData.PernrList = '';
                        vHeadRequestData.Message = this.getView().getModel("HOTransferLocalMDL").getProperty("/Message");
                        vHeadRequestData.OfficerAwardFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
                        // vHeadRequestData.Requestor = 'R';
                        vHeadRequestData.Requestor = this.getView().getModel("HOTransferLocalMDL").getProperty("/Requestor");
                        vHeadRequestData.SuccessAll = this.getView().getModel("HOTransferLocalMDL").getProperty("/SuccessAll");

                        //Uploaded Item Data
                        vHeadRequestData.ItemSet = aFinalWorksheetArray;

                        vHeadRequestData.InputFlag = "V";

                        var oBackEndModel = this.getOwnerComponent().getModel();
                        oBackEndModel.setUseBatch(false);
                        sap.ui.core.BusyIndicator.show(0);
                        oBackEndModel.create(
                            "/HeaderSet", vHeadRequestData, {
                            success: jQuery.proxy(that._fGetOfficerItemRequestSuccess, that), //binded same success call of Go Button
                            error: jQuery.proxy(that._fBackEndInvocationError, that)
                        });


                    };
                })(f).bind(this);

                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function (fileData) {
                        var binary = "";
                        var pt = this;
                        var reader = new FileReader();
                        reader.onload = function (e) {
                            var bytes = new Uint8Array(reader.result);
                            var length = bytes.byteLength;
                            for (var i = 0; i < length; i++) {
                                binary += String.fromCharCode(bytes[i]);
                            }
                            //pt.result  - readonly so assign content to another property
                            pt.content = binary;
                            pt.onload(); // thanks to @Denis comment
                        }
                        reader.readAsArrayBuffer(fileData);
                    }
                }

                reader.readAsBinaryString(f);
            },

            //Download data into excel from table with Error msg column
            onExportTemplate_Table: function () {
                var aCurrentRequestTableData = this.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getData(),
                    tFinalWorksheetArray = [];

                for (var i = 0; i < aCurrentRequestTableData.length; i++) {

                    if (aCurrentRequestTableData[i].JoinDate) {
                        var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                            pattern: "dd.MM.yyyy"
                        }),
                            tDate = oFormatDate.format(aCurrentRequestTableData[i].JoinDate);
                    }

                    var tObj = {
                        Status: aCurrentRequestTableData[i].Message,
                        Request_ID: aCurrentRequestTableData[i].RequestId,
                        PF_NO: aCurrentRequestTableData[i].Pernr,
                        New_Branch: aCurrentRequestTableData[i].ZbranchBfRep,
                        New_Zone: aCurrentRequestTableData[i].ZzoneBfRep,
                        New_CityAgglomeration: aCurrentRequestTableData[i].CityAgglomeration,
                        New_Department: aCurrentRequestTableData[i].DeptBfRep,
                        New_Position: aCurrentRequestTableData[i].PlansBfRep,
                        Joining_Date: tDate,
                        Manual_Transfer: aCurrentRequestTableData[i].ManualTransfer
                    }
                    tFinalWorksheetArray.push(tObj);

                }

                /* create workbook & set props*/
                var wb = {
                    SheetNames: [],
                    Sheets: {}
                };
                wb.Props = {
                    Title: "Excel Template",
                    Author: "Nailesh Kumar"
                };

                /*create sheet data & add to workbook*/
                var ws = XLSX.utils.json_to_sheet(tFinalWorksheetArray);
                var ws_name = "Template";
                XLSX.utils.book_append_sheet(wb, ws, ws_name);
                var wbout = XLSX.write(wb, {
                    bookType: 'xlsx',
                    bookSST: true,
                    type: 'binary'
                });
                saveAs(new Blob([this._s2ab(wbout)], {
                    type: "application/octet-stream"
                }), 'SampleTemplate_Table.xlsx');

            },

            //New Zone - F4 Help - Request Screen
            onValueHelpNewZone_forRequest: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();
                var zRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId");

                if (zRequestId) { //Request RF4Help

                    // Path = oEvent.getParameter("rowBindingContext");
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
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

                            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);


                            //making Branch, Dept, Position as initial
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRepText", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRepText", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", '');

                            //making New Branch F4 editable logic
                            var spath = Path.split("/")[1],
                                sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                                sItems = that.getView().byId("idOfficerCreateMassTORequestTable").getModel('OfficerRequestItemModel').getData();

                            // if (sOfficerAwardFlag == "O") { //Officer
                            //     if (sItems[spath].PERSK == "G1" || sItems[spath].PERSK == "G2" || sItems[spath].PERSK == "G3") {
                            //         that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", false); //New Branch F4 Disable
                            //         that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditDepartment", true); //New Department F4 Enable
                            //     } else if (sItems[spath].PERSK == "G4" || sItems[spath].PERSK == "G5" || sItems[spath].PERSK == "G6" || sItems[spath].PERSK == "G7" || sItems[spath].PERSK == "G8") {
                            //         that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                            //     } else if (sItems[spath].PERSK == "") {
                            //         that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                            //     }
                            // } else if (sOfficerAwardFlag == "A") { //Award Staff
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", true); // New Branch F4 Enable
                            // }
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditCity", true); // New Branch F4 Enable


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
                        }, {
                            label: "Preference",
                            template: "Pref"
                        }]
                    });
                    oValueHelpDialog.getTable().setModel(oColModel, "columns");

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    aSearch = '', aField = 'Z', aDepartment = '', aBranch = '', aZone = '',
                        aPernr = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/Pernr"),
                        aRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId"),
                        aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.callFunction(
                        "/RValuehelp", {
                        method: "GET",
                        urlParameters: {
                            Department: aDepartment,
                            Branch: aBranch,
                            Zone: aZone,
                            Flag: aFlag,
                            Field: aField,
                            Search: aSearch,
                            Pernr: aPernr,
                            RequestId: aRequestId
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
                                    "/RValuehelp", {
                                    method: "GET",
                                    urlParameters: {
                                        Department: aDepartment,
                                        Branch: aBranch,
                                        Zone: aZone,
                                        Flag: aFlag,
                                        Field: aField,
                                        Search: aSearch,
                                        Pernr: aPernr,
                                        RequestId: aRequestId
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

                } else { //F4Help
                    that.onValueHelpNewZone(oEvent);
                }

            },

            //New Branch F4 Help - Request Screen
            onValueHelpNewBranch_forRequest: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                var zRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId");

                if (zRequestId) { //Request RF4Help

                    this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    this.aKeys = ["CODE"];
                    this.aDescr = ["TEXT"];
                    this.aPref = ["Pref"];
                    var oValueHelpDialog = new ValueHelpDialog({
                        basicSearchText: "",
                        title: "Select Branch",
                        supportMultiselect: false,
                        supportRanges: false,
                        supportRangesOnly: false,
                        key: this.aKeys[0],
                        descriptionKey: this.aDescr[0],
                        keys: this.aPref[0],
                        // stretch: sap.ui.Device.system.phone,
                        resizable: true,
                        draggable: true,
                        contentWidth: "200px",
                        ok: function (oControlEvent) {
                            // var aTokens = oControlEvent.getParameter("tokens");
                            // this.getView().byId("idSelPernr").setTokens(aTokens);
                            // this.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

                            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].mAggregations.customData[0].getValue().Pref.split('-')[0]); //Zone
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].mAggregations.customData[0].getValue().Pref.split('-')[1]); //ZoneText
                            //making Dept, Position as initial
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRepText", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", '');

                            //making New Dept F4 editable logic
                            var spath = Path.split("/")[1],
                                sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                                sItems = that.getView().byId("idOfficerCreateMassTORequestTable").getModel('OfficerRequestItemModel').getData();

                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditDepartment", true); //New Dept F4 Enable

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
                        },
                        {
                            label: "Preference",
                            template: "Pref"
                        }]
                    });
                    oValueHelpDialog.getTable().setModel(oColModel, "columns");

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    aSearch = '', aField = 'B', aDepartment = '', aBranch = '',
                        aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                        aPernr = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/Pernr"),
                        aRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId"),
                        aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.callFunction(
                        "/RValuehelp", {
                        method: "GET",
                        urlParameters: {
                            Department: aDepartment,
                            Branch: aBranch,
                            Zone: aZone,
                            Flag: aFlag,
                            Field: aField,
                            Search: aSearch,
                            Pernr: aPernr,
                            RequestId: aRequestId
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
                                    "/RValuehelp", {
                                    method: "GET",
                                    urlParameters: {
                                        Department: aDepartment,
                                        Branch: aBranch,
                                        Zone: aZone,
                                        Flag: aFlag,
                                        Field: aField,
                                        Search: aSearch,
                                        Pernr: aPernr,
                                        RequestId: aRequestId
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

                } else { //F4Help
                    that.onValueHelpNewBranch(oEvent);
                }

            },

            //New Dept F4 Help - Request Screen
            onValueHelpNewDepartment_forRequest: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                var zRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId");

                if (zRequestId) { //Request RF4Help

                    this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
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

                            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                            //making Position as initial
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", '');
                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", '');

                            //making New Dept F4 editable logic
                            var spath = Path.split("/")[1],
                                sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                                sItems = that.getView().byId("idOfficerCreateMassTORequestTable").getModel('OfficerRequestItemModel').getData();

                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditPosition", true); //New Position F4 Enable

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
                        }, {
                            label: "Preference",
                            template: "Pref"
                        }]
                    });
                    oValueHelpDialog.getTable().setModel(oColModel, "columns");

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    aSearch = '', aField = 'D', aDepartment = '',
                        aBranch = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZbranchBfRep"),
                        aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                        aPernr = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/Pernr"),
                        aRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId"),
                        aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.callFunction(
                        "/RValuehelp", {
                        method: "GET",
                        urlParameters: {
                            Department: aDepartment,
                            Branch: aBranch,
                            Zone: aZone,
                            Flag: aFlag,
                            Field: aField,
                            Search: aSearch,
                            Pernr: aPernr,
                            RequestId: aRequestId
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
                                    "/RValuehelp", {
                                    method: "GET",
                                    urlParameters: {
                                        Department: aDepartment,
                                        Branch: aBranch,
                                        Zone: aZone,
                                        Flag: aFlag,
                                        Field: aField,
                                        Search: aSearch,
                                        Pernr: aPernr,
                                        RequestId: aRequestId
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

                } else { //F4Help
                    that.onValueHelpNewDepartment(oEvent);
                }
            },

            //New Position F4 Help
            onValueHelpNewPosition_forRequest: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                var zRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId");

                if (zRequestId) { //Request RF4Help

                    this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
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

                            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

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
                        }, {
                            label: "Preference",
                            template: "Pref"
                        }]
                    });
                    oValueHelpDialog.getTable().setModel(oColModel, "columns");

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    aSearch = '', aField = 'S',
                        aDepartment = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/DeptBfRep"),
                        aBranch = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZbranchBfRep"),
                        aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                        aPernr = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/Pernr"),
                        aRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId"),
                        aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.callFunction(
                        "/RValuehelp", {
                        method: "GET",
                        urlParameters: {
                            Department: aDepartment,
                            Branch: aBranch,
                            Zone: aZone,
                            Flag: aFlag,
                            Field: aField,
                            Search: aSearch,
                            Pernr: aPernr,
                            RequestId: aRequestId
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
                                    "/RValuehelp", {
                                    method: "GET",
                                    urlParameters: {
                                        Department: aDepartment,
                                        Branch: aBranch,
                                        Zone: aZone,
                                        Flag: aFlag,
                                        Field: aField,
                                        Search: aSearch,
                                        Pernr: aPernr,
                                        RequestId: aRequestId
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

                } else {
                    that.onValueHelpNewPosition(oEvent);
                }

            },

            //City Agglomeration F4 Help - Request Screen
            onValueHelpCityAgglomeration_forRequest: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("OfficerRequestItemModel").getPath();

                var zRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId");

                if (zRequestId) { //Request RF4Help

                    this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                    that.getView().byId("idBtnRequestValidate").setVisible(true);
                    that.getView().byId("idBtnRequestSubmit").setVisible(false);
                    this.aKeys = ["CODE"];
                    this.aDescr = ["TEXT"];
                    var oValueHelpDialog = new ValueHelpDialog({
                        basicSearchText: "",
                        title: "Select City",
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

                            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/CityAgglomeration", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                            // that.getView().byId("idOfficerCreateMassTOTable").getModel("OfficerItemModel").setProperty(Path + "/PlansBfRepText", oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));

                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRep", oControlEvent.getParameters("tokens").tokens[0].mAggregations.customData[0].getValue().Pref.split('-')[0]); //Zone
                            that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZzoneBfRepText", oControlEvent.getParameters("tokens").tokens[0].mAggregations.customData[0].getValue().Pref.split('-')[1]); //ZoneText

                            // if(oControlEvent.getParameters("tokens").tokens[0].getProperty("text") === ""){
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", true); //New Branch F4 Disable

                            // }else{
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditBranch", false); //New Branch F4 Disable
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditDepartment", true); //New Branch F4 Disable
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/EditPosition", true); //New Branch F4 Disable
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRep", '');
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRepText", '');
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRepText", '');
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRepText", '');
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/PlansBfRep", '');
                            //     that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/DeptBfRep", '');
                            // }
                            //making Branch as initial


                            //making New Dept F4 editable logic
                            var spath = Path.split("/")[1],
                                sOfficerAwardFlag = that.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag"),
                                sItems = that.getView().byId("idOfficerCreateMassTORequestTable").getModel('OfficerRequestItemModel').getData();

                            // that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").setProperty(Path + "/ZbranchBfRepText", ''); //New Branch F4 Disable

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
                            label: "City Code",
                            template: "CODE"
                        }, {
                            label: "Description",
                            template: "TEXT"
                        }, {
                            label: "Preference",
                            template: "Pref"
                        }]
                    });
                    oValueHelpDialog.getTable().setModel(oColModel, "columns");

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    aSearch = '', aField = 'C',
                        aDepartment = '',
                        aBranch = '',
                        aZone = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/ZzoneBfRep"),
                        aPernr = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/Pernr"),
                        aRequestId = that.getView().byId("idOfficerCreateMassTORequestTable").getModel("OfficerRequestItemModel").getProperty(Path + "/RequestId"),
                        aFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");

                    sap.ui.core.BusyIndicator.show();

                    oBackEndModel.callFunction(
                        "/RValuehelp", {
                        method: "GET",
                        urlParameters: {
                            Department: aDepartment,
                            Branch: aBranch,
                            Zone: aZone,
                            Flag: aFlag,
                            Field: aField,
                            Search: aSearch,
                            Pernr: aPernr,
                            RequestId: aRequestId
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
                            placeholder: "Search With City Description",
                            search: function (event) {
                                aSearch = event.getSource().getValue();
                                var oBackEndModel = this.getOwnerComponent().getModel();
                                sap.ui.core.BusyIndicator.show();

                                oBackEndModel.callFunction(
                                    "/RValuehelp", {
                                    method: "GET",
                                    urlParameters: {
                                        Department: aDepartment,
                                        Branch: aBranch,
                                        Zone: aZone,
                                        Flag: aFlag,
                                        Field: aField,
                                        Search: aSearch,
                                        Pernr: aPernr,
                                        RequestId: aRequestId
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

                } else { //F4Help
                    that.onValueHelpCityAgglomeration(oEvent);
                }

            },

            //Validate or Submit Button for Request Section
            onPressRequestSubmit: function (oEvent) {
                var oHeadRequestData = {}, aItemRequestData = [], sStatus;

                oHeadRequestData.Pernr = this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr");
                oHeadRequestData.Name = this.getView().getModel("HOTransferLocalMDL").getProperty("/Name");
                oHeadRequestData.BranchCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchCode");
                oHeadRequestData.BranchText = this.getView().getModel("HOTransferLocalMDL").getProperty("/BranchText");
                oHeadRequestData.ZoneCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneCode");
                oHeadRequestData.ZoneText = this.getView().getModel("HOTransferLocalMDL").getProperty("/ZoneText");
                oHeadRequestData.CadreCode = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreCode");
                oHeadRequestData.CadreDesignation = this.getView().getModel("HOTransferLocalMDL").getProperty("/CadreDesignation");
                oHeadRequestData.Error = this.getView().getModel("HOTransferLocalMDL").getProperty("/Error");
                oHeadRequestData.PernrList = sFinalTokens;
                oHeadRequestData.Message = this.getView().getModel("HOTransferLocalMDL").getProperty("/Message");
                oHeadRequestData.OfficerAwardFlag = this.getView().getModel("HOTransferLocalMDL").getProperty("/OfficerAwardFlag");
                // oHeadRequestData.Requestor = 'R';
                oHeadRequestData.Requestor = this.getView().getModel("HOTransferLocalMDL").getProperty("/Requestor");
                oHeadRequestData.SuccessAll = this.getView().getModel("HOTransferLocalMDL").getProperty("/SuccessAll");

                //Item Data
                aItemRequestData = this.getView().byId("idOfficerCreateMassTORequestTable").getModel('OfficerRequestItemModel').getData();
                oHeadRequestData.ItemSet = aItemRequestData;

                if (oEvent.getParameters().id.includes("RequestSubmit")) {
                    sStatus = "Submit";
                } else if (oEvent.getParameters().id.includes("RequestValidate")) {
                    sStatus = "Validate";
                }

                //Validate
                if (sStatus == "Validate") {
                    oHeadRequestData.InputFlag = "V";
                    var oUploadCollection = this.getView().byId("UploadCollection_forRequest"),
                        AttLength = oUploadCollection.getItems().length;
                    if (AttLength > 0) {
                        var oModel = this.getView().getModel("ProjectData");
                        var oModelData = oModel.getData();
                        var aFinalAttachArray = [];
                        var aAttachObj = {
                            Pernr: this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr"),
                            RequestId: '',
                            FileName: oModelData.Attachments[0].Fname,
                            Value: oModelData.Attachments[0].Fdata,
                            MimeType: oModelData.Attachments[0].Ftype
                        };
                        aFinalAttachArray.push(aAttachObj);

                        oHeadRequestData.AttachmentSet = aFinalAttachArray;
                    } else {
                        var msg = "Signature is mandatory";
                        MessageBox.warning(msg, {
                            title: "Information"
                        });
                        return;
                    }

                }

                //Submit
                if (sStatus == "Submit") {
                    oHeadRequestData.InputFlag = "S";

                    //Attachments
                    var oUploadCollection = this.getView().byId("UploadCollection_forRequest"),
                        AttLength = oUploadCollection.getItems().length;
                    if (AttLength > 0) {
                        var oModel = this.getView().getModel("ProjectData");
                        var oModelData = oModel.getData();
                        var aFinalAttachArray = [];
                        var aAttachObj = {
                            Pernr: this.getView().getModel("HOTransferLocalMDL").getProperty("/Pernr"),
                            RequestId: '',
                            FileName: oModelData.Attachments[0].Fname,
                            Value: oModelData.Attachments[0].Fdata,
                            MimeType: oModelData.Attachments[0].Ftype
                        };
                        aFinalAttachArray.push(aAttachObj);

                        oHeadRequestData.AttachmentSet = aFinalAttachArray;
                    } else {
                        var msg = "Attachment is mandatory";
                        MessageBox.warning(msg, {
                            title: "Information"
                        });
                        return;
                    }

                }

                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/HeaderSet", oHeadRequestData, {
                    success: jQuery.proxy(this._fvalidateRequestSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });

            },


            _fvalidateRequestSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                if (oData.Message !== "") {
                    this.getView().byId("idtableTextRequest").setVisible(true);
                    this.getView().byId("idtableTextRequest").setText(oData.Message)
                }

                // if (oData.InputFlag == "V") { //Validate
                //Re-Binding Head Data
                that._fGetHeaderSuccess(oData);

                //Re-Binding Items Table
                that._fGetOfficerItemRequestSuccess(oData);
                // }

                if (oData.InputFlag == "S" && oData.SuccessAll == "S") { //Submit
                    sap.m.MessageBox.success("Transfer Order has been initiated successfully.", {
                        title: "Success",
                        actions: [sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                that.onPressCancel();

                                // that.getView().getModel("HOTransferLocalMDL").setProperty("/SubmitVisible", false);
                                // that.getView().getModel("HOTransferLocalMDL").setProperty("/ValidateVisible", true);
                            }
                        }

                    });
                    that.clearData_forRequest();
                }


            }

        });
    });
