sap.ui.define([
        // "sap/ui/core/mvc/Controller",
        "zvrsrequest/controller/BaseController",
        "sap/ui/model/json/JSONModel",
        "sap/ui/core/format/DateFormat",
        "sap/m/MessageBox",
        "sap/m/MessageToast",
        "sap/m/UploadCollectionParameter",
        "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
        "sap/ui/model/Filter",
        "sap/ui/model/FilterOperator",
        'sap/m/Dialog',
        'sap/m/Button',
        'sap/m/library',
        'sap/m/Text',
        "zvrsrequest/model/formatter",
    ],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (BaseController, JSONModel, DateFormat, MessageBox, MessageToast, UploadCollectionParameter, ValueHelpDialog, Filter, FilterOperator, Dialog, Button, mobileLibrary, Text, formatter) {
        "use strict";
        var ButtonType = mobileLibrary.ButtonType;
        var that, ResignLocalMDL, DateMDL, oInItSetModel, ResignHistoryModel, sPernr, sOthersPerrn, sReqId = "",
            Path, oServiceModel, excelContent = [],
            sSelReqID, sSelPernr, TabModel;
        return BaseController.extend("zvrsrequest.controller.View1", {
            onInit: function () {
                that = this;
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("idOthersSwitchUserBtn").setVisible(false);
                    this.getView().byId("idSelfSwitchUserBtn").setVisible(false);
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    this.getView().byId("idBtnCancel").setVisible(false);
                    return;
                }
                var obj = {
                    "Attachments": []
                };


                //Setting Date Range
                var date = new Date(); //new Date('2022', '1', '27')

                this.getView().byId("idResignDate").setMinDate();
                this.getView().byId("idResignDate").setMaxDate(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));

                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel();

                //Local Model
                ResignLocalMDL = new JSONModel();
                this.getView().setModel(ResignLocalMDL, "ResignLocalMDL");
                ResignLocalMDL.setSizeLimit("10000");

                DateMDL = new JSONModel();
                this.getView().setModel(DateMDL, "DateMDL");

                TabModel = new JSONModel();
                this.getView().setModel(TabModel, "TabModel");
                TabModel.setSizeLimit("10000");


                var oFeedbackMDL = new JSONModel([]);
                this.getView().setModel(oFeedbackMDL, "FeedbackMDL");

                //Claim History
                var sEmptyUC = [];
                ResignHistoryModel = new JSONModel([]);
                ResignHistoryModel.setData(sEmptyUC);
                this.getView().setModel(ResignHistoryModel, "ResignHistoryModel");

                oInItSetModel = new JSONModel();
                this.getView().setModel(oInItSetModel, "oInItSetModel");
                oInItSetModel.setSizeLimit("10000");

                //feeback
                var oFeedbackMDL = new JSONModel([]);
                this.getView().setModel(oFeedbackMDL, "FeedbackMDL");

                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);

                // sPernr = "25265";
                // sPernr = "32963";
                // sPernr = "30496";
                // sPernr = "32990";
                // sPernr = "16762";
                //sPernr = "33343";
                // sPernr = "27588";

                sOthersPerrn = "";

                this.fGetHeaderCall();

            },

            fGetHeaderCall: function () {
                var oBackEndModel = this.getOwnerComponent().getModel();
                // sap.ui.core.BusyIndicator.show();

                oBackEndModel.read("/ResignationSet(Reqid='" + sOthersPerrn + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                    urlParameters: {
                        "$expand": "Loans,Feedback"
                    },
                    success: (this._fGetHeaderSuccess),
                    error: (this._fBackEndInvocationError)
                });

            },
            _fGetHeaderSuccess: function (oData) {
                //Reset all items of the Page - hide form fields, remove items from table and attchment
                // that.onPressCancel();

                // sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("ResignLocalMDL").setData(oData);
                that.getView().getModel("FeedbackMDL").setData(oData.Feedback && oData.Feedback.results) || [];



                //Removing intial zeros from PF in Header 
                var HeaderPF1 = that.getView().getModel("ResignLocalMDL").getProperty("/Pernr");
                var HeaderPF = HeaderPF1.substring(3, 8);
                that.getView().getModel("ResignLocalMDL").setProperty("/Pernr", HeaderPF);

                that.getView().getModel("TabModel").setData(oData.Loans.results);
                TabModel.updateBindings();
                TabModel.refresh();
                for (let i = 0; i < TabModel.getData().length; i++) {
                    if (TabModel.getData()[i].Lgart == "BOND") {
                        that.getView().byId("idTable").getItems()[i].getCells()[1].setEnabled(false);
                        that.getView().byId("idTable").getItems()[i].getCells()[2].setEnabled(false);
                        that.getView().byId("idTable").getItems()[i].getCells()[3].setEnabled(false);
                        that.getView().byId("idTable").getItems()[i].getCells()[4].setEnabled(false);
                        that.getView().byId("idTable").getItems()[i].getCells()[5].setEnabled(false);
                        that.getView().byId("idTable").getItems()[i].getCells()[0].setEnabled(false);
                    }
                }

                var oBackEndModel = that.getOwnerComponent().getModel();
                // sap.ui.core.BusyIndicator.show();

                //Loan List (Table)
                var bFilters = [];
                bFilters.push(new sap.ui.model.Filter("Identifier1", sap.ui.model.FilterOperator.EQ, 'Loans'));

                //Loan List (Table) - Read call
                oBackEndModel.read("/ValueHelpSet()", {
                    filters: bFilters,
                    success: (that._fGetLoanListSuccess),
                    error: (that._fBackEndInvocationError)
                });


                //Application Type List
                var aFilters = [];
                aFilters.push(new sap.ui.model.Filter("Identifier1", sap.ui.model.FilterOperator.EQ, 'APPTY'));
                if (oData.Pernr == sPernr) {
                    aFilters.push(new sap.ui.model.Filter("Identifier2", sap.ui.model.FilterOperator.EQ, sPernr));
                } else {
                    aFilters.push(new sap.ui.model.Filter("Identifier2", sap.ui.model.FilterOperator.EQ, sOthersPerrn));
                }
                //Application Type - Read call
                oBackEndModel.read("/ValueHelpSet()", {
                    filters: aFilters,
                    success: (that._fGetAppTypeListSuccess),
                    error: (that._fBackEndInvocationError)
                });

            },

            //Loan List (Table) - Success call
            _fGetLoanListSuccess: function (oData) {
                // sap.ui.core.BusyIndicator.hide();
                oInItSetModel.setProperty("/LoansList", oData.results);

            },

            //Application Type List - Success call
            _fGetAppTypeListSuccess: function (oData) {
                // sap.ui.core.BusyIndicator.hide();
                oInItSetModel.setProperty("/AppTypeList", oData.results);
            },

            _fBackEndInvocationError: function (oData, response) {
                // sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", true);
                var sMsg;
                if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                    sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                } else {
                    sMsg = oData.responseText;
                }

                sap.m.MessageBox.error(sMsg);
            },
            _fBackEndInvocationError1: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", true);
                var sMsg;
                if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                    sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                } else {
                    sMsg = oData.responseText;
                }

                sap.m.MessageBox.error(sMsg);
            },

            //Table item
            _TabEmptyModel: function (oEvt) {
                if (sOthersPerrn !== "") { //Other Pernr
                    return [{
                        "Reqid": sReqId,
                        "Pernr": sOthersPerrn,
                        "Lgart": "",
                        "Lgtxt": "",
                        "Bankn": "",
                        "Lonty": "",
                        "Lonbr": "",
                        "Lbtxt": "",
                        "Osamt": "",
                        "Locmt": "",
                    }]
                } else { //Pernr
                    return [{
                        "Reqid": sReqId,
                        "Pernr": sPernr,
                        "Lgart": "",
                        "Lgtxt": "",
                        "Bankn": "",
                        "Lonty": "",
                        "Lonbr": "",
                        "Lbtxt": "",
                        "Osamt": "",
                        "Locmt": "",
                    }]
                }
            },

            //initial loading of line items
            _onInitAppData: function (oEvt) {
                var aTabData = this._TabEmptyModel(),
                    oTabItemModel = new JSONModel();
                oTabItemModel.setData(aTabData);
                this.getView().byId("idTable").setModel(oTabItemModel, "TabModel");
            },

            //Add button - Table
            _onAddTabRow: function (oEvt) {
                var aTabData = this._TabEmptyModel(),
                    arrFiltered = [],
                    arrData = this.getView().byId("idTable").getModel('TabModel').getData(),
                    oModel = new JSONModel(),
                    sMessage;

                arrFiltered = arrData.filter(function (val, indx, ares) {
                    return val.Osamt == '' || val.Osamt == '0.00';
                })
                // if (arrFiltered.length) {
                //     sMessage = "Please enter the Empty Row to add new Row!";
                //     sap.m.MessageBox.success(sMessage);

                // } else {
                arrData.push(aTabData[0]);
                // }
                oModel.setData(arrData);
                this.getView().byId("idTable").setModel(oModel, 'TabModel');
            },

            //Delete Button - BDE table
            _onDeleteTabrow: function () {
                // var arrData = [], arrSelectedPaths = [],
                //     oModel = new JSONModel(), index, indx, arrDeleteRecs = [], arrFinalData = [], arrFilteredData = [];

                // //calculate index of deleted row
                // arrSelectedPaths = this.getView().byId("idTable").getSelectedContextPaths();
                // arrData = this.getView().byId("idTable").getModel('TabModel').getData();

                // //removing the row
                // for (index = 0; index < arrSelectedPaths.length; index++) {
                //     arrFilteredData = arrData.filter(function (val, ind, res) {
                //         return ind == parseInt(arrSelectedPaths[index].slice(1));
                //     });
                //     arrDeleteRecs.push(arrFilteredData[0]);
                // }
                // for (indx = 0; indx < arrDeleteRecs.length; indx++) {
                //     arrData = arrData.filter(function (val, ind, res) {
                //         return val.Osamt !== arrDeleteRecs[indx].Osamt;
                //     });
                // }
                // // oModel.setData(arrData);
                var selectedItem = this.getView().byId("idTable").getSelectedItem().getBindingContext("TabModel").getPath().split("/")[1];
                var oModel = this.getView().getModel("TabModel");
                var oData = oModel.getData();
                oData.splice(selectedItem, 1);
                this.getView().byId("idTable").setModel(oModel, 'TabModel');

            },

            //Application Type
            onActionAppType: function () {
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Appty")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/AppTypeVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/AppTypeVs", "Error");
                    ValidateFlag = true;
                }
            },

            //Disciplinary Action Details - Text
            onActionDisciplinaryText: function () {
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Diade")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/DisciplinaryTextVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/DisciplinaryTextVs", "Error");
                    ValidateFlag = true;
                }
            },

            // Date validation for 90 days
            onChangeDate: function (oEvent) {
                var ResignDate = new Date(that.getView().byId("idResignDate").getDateValue());
                ResignDate = new Date(ResignDate.getFullYear(), ResignDate.getMonth(), ResignDate.getDate(), 12, 30);
                var dPernr;
                // var ResignDate = that.getView().byId("idResignDate").getDateValue();
                if ((this.getView().getModel("ResignLocalMDL").getData().Pernr) == sPernr) {
                    dPernr = this.getView().getModel("ResignLocalMDL").getData().Pernr;
                } else {
                    dPernr = this.getView().getModel("ResignLocalMDL").getData().Pernr;
                }

                var oBackEndModel = that.getOwnerComponent().getModel();
                var sDateCall = encodeURIComponent(ResignDate.toJSON().slice(0, ResignDate.toJSON().indexOf(".")));
                oBackEndModel.read("/ResignationDateSet(Pernr='" + dPernr + "',Appdt=datetime'" + sDateCall + "')", {

                    success: function (oData, response) {
                        DateMDL.setData(oData);
                        var AppDate = oData.Trldt;
                        that.getView().getModel("ResignLocalMDL").setProperty("/Trldt", AppDate);
                    }

                });

                // ResignDate.setDate(ResignDate.getDate() + 90);
                // ResignDate = new Date(ResignDate.getFullYear(), ResignDate.getMonth(), ResignDate.getDate(), 12, 30);
                // this.getView().getModel("ResignLocalMDL").setProperty("/Trldt", ResignDate);
            },

            //Resignation Reason text
            onActionResignReason: function () {
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Regrs")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/ResignReasonVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/ResignReasonVs", "Error");
                    ValidateFlag = true;
                }
            },

            //Requested Relieving Date
            onActionRequestedRelievingDate: function () {
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Erldt")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/RequestedRelievingDateVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/RequestedRelievingDateVs", "Error");
                    ValidateFlag = true;
                }
            },

            //Disciplinary Action Status
            onDisciplinaryAction: function () {
                var selDisciplinaryAction = this.getView().getModel("ResignLocalMDL").getProperty("/Diast");
                if (selDisciplinaryAction == "NA") {
                    this.getView().byId("idDisciplinaryText").setVisible(false);
                    this.getView().getModel("ResignLocalMDL").setProperty("/Diade", '');
                    this.getView().byId("idMessageupload").setText("Kindly refrain from uploading files other than .PDF, .JPG, .JPEG and .PNG");
                } else { //Contemplated, Initiated, Pending
                    this.getView().byId("idDisciplinaryText").setVisible(true);
                    this.getView().getModel("ResignLocalMDL").setProperty("/Diade", '');
                    this.getView().byId("idMessageupload").setText("Supported document is mandatory for the selected Disciplinary Action Status. Kindly refrain from uploading files other than .PDF, .JPG, .JPEG and .PNG");
                }

            },

            //Request for Early Relieving
            onEarlyRelievingAction: function () {
                var selEarlyRelievingAction = this.getView().getModel("ResignLocalMDL").getProperty("/Erlrq");
                if (selEarlyRelievingAction == "No") {
                    this.getView().byId("idRequestedRelievingDate").setVisible(false);
                    this.getView().getModel("ResignLocalMDL").setProperty("/Erldt", null);
                } else if (selEarlyRelievingAction == "Yes") {
                    this.getView().byId("idRequestedRelievingDate").setVisible(true);
                    this.getView().getModel("ResignLocalMDL").setProperty("/Erldt", null);
                }
            },

            //Loans List - Table
            onLoansListChange: function (oEvt) {
                Path = oEvt.getSource().getBindingContext("TabModel").getPath();
                var sLoansText = (oEvt.getSource().getValue()).toString().trim();
                that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Lgtxt", sLoansText);

                var Path1 = oEvt.getSource().getBindingContext("TabModel").getPath().split("/")[1];
                if (sLoansText == "No Liability") {
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[1].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[2].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[3].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[4].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[5].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[0].setEnabled(false);
                    that.getView().byId("idTable").getItems()[Number(Path1)].getCells()[4].setValue("0.00");
                }
            },

            //Change Account No - Table
            _onChangeAccountNo: function (oEvt) {
                Path = oEvt.getSource().getBindingContext("TabModel").getPath();
                var sAccountNo = (oEvt.getSource().getValue()).toString().trim();
                that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Bankn", sAccountNo);
            },

            //Change O/S Amount - Table
            _onChangeAmount: function (oEvt) {
                Path = oEvt.getSource().getBindingContext("TabModel").getPath();
                var sAmt = (oEvt.getSource().getValue()).toString().trim();
                if (sAmt) {
                    that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Osamt", (parseFloat(sAmt).toFixed(2)));
                } else {
                    that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Osamt", '');
                }
            },

            //Branch ValueHelp Set - Table
            onValueHelpLoanBranch: function (oEvent) {
                Path = oEvent.getSource().getBindingContext("TabModel").getPath();
                this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
                this.aKeys = ["Zbbranch"];
                this.aDescr = ["ZbranchText"];
                var oValueHelpDialog = new ValueHelpDialog({
                    basicSearchText: "",
                    title: "Select Branch",
                    supportMultiselect: false,
                    supportRanges: false,
                    supportRangesOnly: false,
                    key: this.aKeys[0],
                    descriptionKey: this.aDescr[0],
                    stretch: sap.ui.Device.system.phone,
                    ok: function (oControlEvent) {
                        that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        // that.getView().getModel("TabModel").setProperty("/Lonbr", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        // that.getView().getModel("TabModel").setProperty("/Lbtxt", oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));

                        that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Lonbr", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
                        that.getView().byId("idTable").getModel("TabModel").setProperty(Path + "/Lbtxt", oControlEvent.getParameters("tokens").tokens[0].getProperty("text").split(" (")[0]);

                        oValueHelpDialog.close();
                    },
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
                        label: "Branch Code",
                        template: "Zbbranch"
                    }, {
                        label: "Branch Description",
                        template: "ZbranchText"
                    }]
                });
                oValueHelpDialog.getTable().setModel(oColModel, "columns");
                // oValueHelpDialog.getTable().setModel(this.getModel());
                oValueHelpDialog.getTable().setModel(this.getOwnerComponent().getModel());
                if (oValueHelpDialog.getTable().bindRows) {
                    oValueHelpDialog.getTable().bindRows("/ZhrSrchBranchSet", null, null);
                }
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
                        placeholder: "Enter Branch",
                        liveChange: function (event) {
                            var sValue = event.getParameters().newValue;
                            if (isNaN(sValue)) {
                                var oFilter1 = new sap.ui.model.Filter("ZbranchText", "Contains", (event.getSource().getValue()));
                            } else {
                                var oFilter1 = new sap.ui.model.Filter("Zbbranch", "Contains", (event.getSource().getValue()));
                            }
                            var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
                            var oFilterArray = new Filter([oFilter1], false);
                            bindingInfo.filter([oFilterArray]);
                            // bindingInfo.filter([oFilter1, oFilter2]);
                        }
                        // search: function(event) {
                        //     var sValue = event.getParameters().newValue;
                        //     if (isNaN(sValue)) {
                        //         var oFilter1 = new sap.ui.model.Filter("Ename", "Contains", (event.getSource().getValue()));
                        //     } else {
                        //         var oFilter1 = new sap.ui.model.Filter("Pernr", "Contains", (event.getSource().getValue()));
                        //     }
                        //     var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
                        //     var oFilterArray = new Filter([oFilter1], false);
                        //     bindingInfo.filter([oFilterArray]);
                        // }
                    }));
                }
                oValueHelpDialog.setFilterBar(oFilterBar);
                oValueHelpDialog.open();
                oValueHelpDialog.update();
            },

            //Payload Attachment
            onAttachmentPress: function (oEvent) {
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

            //Validate Header Details - Create Request
            onCreateReqValidate: function () {
                var ValidateFlag = false,
                    msg = "";

                //Application Type
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Appty")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/AppTypeVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/AppTypeVs", "Error");
                    ValidateFlag = true;
                    msg = "Please Enter all Mandatory";
                }

                //Disciplinary Action Status - In case of Contemplated, Initiated & Pending
                var sDisciplinaryActionSel = this.getView().byId("idDisciplinaryAction").getSelectedKey();
                if (sDisciplinaryActionSel == "Contemplated" || sDisciplinaryActionSel == "Initiated" || sDisciplinaryActionSel == "Pending") {
                    if (this.getView().getModel("ResignLocalMDL").getProperty("/Diade")) {
                        this.getView().getModel("ResignLocalMDL").setProperty("/DisciplinaryTextVs", "None");
                    } else {
                        this.getView().getModel("ResignLocalMDL").setProperty("/DisciplinaryTextVs", "Error");
                        ValidateFlag = true;
                        msg = "Please Enter all Mandatory";
                    }
                }

                //Reason for Resignation
                if (this.getView().getModel("ResignLocalMDL").getProperty("/Regrs")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/ResignReasonVs", "None");
                } else {
                    this.getView().getModel("ResignLocalMDL").setProperty("/ResignReasonVs", "Error");
                    ValidateFlag = true;
                    msg = "Please Enter all Mandatory";
                }

                //Requested Relieving Date - In case of Early Relieving as 'Yes'
                var sEarlyRelievingSel = this.getView().byId("idEarlyRelievingAction").getSelectedKey();
                if (sEarlyRelievingSel == "Yes") {
                    if (this.getView().getModel("ResignLocalMDL").getProperty("/Erldt")) {
                        this.getView().getModel("ResignLocalMDL").setProperty("/RequestedRelievingDateVs", "None");
                    } else {
                        this.getView().getModel("ResignLocalMDL").setProperty("/RequestedRelievingDateVs", "Error");
                        ValidateFlag = true;
                        msg = "Please Enter all Mandatory"
                    }
                }

                //Attachment
                // var oUploadCollection = this.getView().byId("UploadCollection"),
                //     AttLength = oUploadCollection.getItems().length;
                // if (sDisciplinaryActionSel == "Contemplated" || sDisciplinaryActionSel == "Initiated" || sDisciplinaryActionSel == "Pending") {
                //     if (AttLength == 0) {
                //         ValidateFlag = true;
                //         msg = "Attachment is mandatory for the selected Disciplinary Action Status.";
                //     }
                // }

                //Declaration check boxes
                var sDecCheck1 = this.getView().byId("idCheckBoxDeclar1").getSelected(),
                    sDecCheck2 = this.getView().byId("idCheckBoxDeclar2").getSelected(),
                    sDecCheck3 = this.getView().byId("idCheckBoxDeclar3").getSelected();
                // sDecCheck4 = this.getView().byId("idCheckBoxDeclar4").getSelected();
                // if (!(sDecCheck1 && sDecCheck2 && sDecCheck3 && sDecCheck4)) { //all Declaration check boxes mandatory
                if (!(sDecCheck1 && sDecCheck2 && sDecCheck3)) { //all Declaration check boxes mandatory
                    ValidateFlag = true;
                    if (msg !== "") {
                        msg = "1. " + msg + "\n2. All the Declaration check boxes are mandatory.";
                    } else {
                        msg = "All the Declaration check boxes are mandatory.";
                    }
                }

                if (msg !== "") {
                    MessageBox.warning(msg, {
                        title: "Information"
                    });
                }

                this.getView().getModel("ResignLocalMDL").setProperty("/ValidateFlag", ValidateFlag);

            },

            //Submit Button
            // onPressSubmit: function () {

            //     // Existing validations
            //     this.onCreateReqValidate();

            //     if (this.getView().getModel("ResignLocalMDL")
            //         .getProperty("/ValidateFlag")) {
            //         return;
            //     }

            //     // Questionnaire Popup
            //     if (!this.Feedbackform) {

            //         this.Feedbackform = sap.ui.xmlfragment(
            //             "Feedbackform",
            //             "zvrsrequest.Fragment.Feedbackform",
            //             this
            //         );

            //         this.getView().addDependent(this.Feedbackform);
            //     }

            //     this.Feedbackform.open();
            // },
            onPressSubmit: function () {

                // Step 1: Existing validations
                this.onCreateReqValidate();

                if (this.getView().getModel("ResignLocalMDL")
                    .getProperty("/ValidateFlag")) {
                    return;
                }

                // Step 2: Get selected Application Type
                var sAppType = this.getView()
                    .byId("idAppType")
                    .getSelectedKey();

                console.log("Selected Application Type:", sAppType);

                // Step 3: Questionnaire only for Resignation / VRS
                if (sAppType === "RES" || sAppType === "VRS") {

                    if (!this.Feedbackform) {

                        this.Feedbackform = sap.ui.xmlfragment(
                            "Feedbackform",
                            "zvrsrequest.Fragment.Feedbackform",
                            this
                        );

                        this.getView().addDependent(this.Feedbackform);
                    }

                    this.Feedbackform.open();

                } else {

                    // Other application types
                    this.onPressConfirmSubmit();

                }
            },
            onValidate: function () {

                var aFeedback = this.getView()
                    .getModel("FeedbackMDL")
                    .getData() || [];

                if (!Array.isArray(aFeedback) || aFeedback.length === 0) {

                    MessageBox.error(
                        "Feedback questionnaire is not available."
                    );

                    return true;
                }

                var bError = aFeedback.some(function (oItem) {

                    return !oItem.Qcomm ||
                        !String(oItem.Qcomm).trim();

                });

                if (bError) {

                    MessageBox.error(
                        "Please fill the feedback form to submit the request!"
                    );

                    return true;
                }

                return false;
            },
            onFeedbackSubmit: function () {

                var bValidate = this.onValidate();

                if (bValidate) {
                    return;
                }

                if (this.Feedbackform) {
                    this.Feedbackform.close();
                }

                this.onPressConfirmSubmit();
            },
            onPressCancelFeedback: function () {

                if (this.Feedbackform) {
                    this.Feedbackform.close();
                }
            },
            onPressConfirmSubmit: function () {
                // this.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", false);
                var oHeadData = {},
                    aItemData = [],
                    index;

                //Req ID
                var oDatTime1 = new Date();
                var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "yyyyMMddHHmmss",
                });
                var oDatTime = oFormatDate.format(oDatTime1);
                var oAppType = this.getView().getModel("ResignLocalMDL").getProperty("/Appty");

                if (sOthersPerrn !== "") { //Other Pernr
                    sReqId = oAppType + oDatTime + sOthersPerrn;
                } else { //Pernr
                    sReqId = oAppType + oDatTime + sPernr;
                }

                //Header Data
                oHeadData.Reqid = sReqId;
                oHeadData.Pernr = this.getView().getModel("ResignLocalMDL").getProperty("/Pernr");
                oHeadData.Ename = this.getView().getModel("ResignLocalMDL").getProperty("/Ename");
                oHeadData.Zcadre = this.getView().getModel("ResignLocalMDL").getProperty("/Zcadre");
                oHeadData.CadreAbbreviation = this.getView().getModel("ResignLocalMDL").getProperty("/CadreAbbreviation");
                oHeadData.Zzone = this.getView().getModel("ResignLocalMDL").getProperty("/Zzone");
                oHeadData.ZzoneText = this.getView().getModel("ResignLocalMDL").getProperty("/ZzoneText");
                oHeadData.Zbranch = this.getView().getModel("ResignLocalMDL").getProperty("/Zbranch");
                oHeadData.ZbranchText = this.getView().getModel("ResignLocalMDL").getProperty("/ZbranchText");
                oHeadData.Appty = this.getView().getModel("ResignLocalMDL").getProperty("/Appty");
                oHeadData.Appdt = this.getView().getModel("ResignLocalMDL").getProperty("/Appdt");
                oHeadData.Diast = this.getView().byId("idDisciplinaryAction").getSelectedKey();
                oHeadData.Diade = this.getView().getModel("ResignLocalMDL").getProperty("/Diade");
                oHeadData.Regrs = this.getView().getModel("ResignLocalMDL").getProperty("/Regrs");
                oHeadData.Trldt = this.getView().getModel("ResignLocalMDL").getProperty("/Trldt");
                oHeadData.Erlrq = this.getView().byId("idEarlyRelievingAction").getSelectedKey();
                oHeadData.Erldt = this.getView().getModel("ResignLocalMDL").getProperty("/Erldt");
                oHeadData.Rqcmt = this.getView().getModel("ResignLocalMDL").getProperty("/Rqcmt");

                // validate Create Request form
                this.onCreateReqValidate();
                if (this.getView().getModel("ResignLocalMDL").getProperty("/ValidateFlag")) {
                    this.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", true);
                    return;
                }

                if (that.getView().byId("idCheckBoxDeclar").getSelected() == true) {
                    oHeadData.Liability = 'X'
                }


                //Item Data
                aItemData = this.getView().byId("idTable").getModel('TabModel').getData();
                // if (aItemData[0].Lgart == "BOND" || aItemData[0].Lgtxt == "" || aItemData[0].Bankn == "" || aItemData[0].Lonty == "" || aItemData[0].Lonbr == "" || aItemData[0].Osamt == "") {
                // aItemData[index].Reqid = sReqId; //pushing Req ID into every row
                oHeadData.Loans = aItemData;
                // }
                // else if (aItemData[0].Lgart !== "" || aItemData[0].Lgtxt !== "" || aItemData[0].Bankn !== "" || aItemData[0].Lonty !== "" || aItemData[0].Lonbr !== "" || aItemData[0].Osamt !== "") {
                //     // Validation - Making item level data "Required" for submission
                if (aItemData.length > 0) {
                    for (var i = 0; i < aItemData.length; i++) {
                        // aItemData[i].Reqid = sReqId; //pushing Req ID into every row
                        if (aItemData[i].Lgart == "" || aItemData[i].Osamt == "") {
                            sap.m.MessageBox.warning("Item such as Loans/Advance and O/S Amount can not be empty", {
                                title: "Informtion"
                            });
                            this.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", true);
                            return;
                        }
                    }
                }
                oHeadData.Loans = aItemData;

                //Mandatory table fields function...
                if (aItemData.length > 0) {
                    for (let i = 0; i < aItemData.length; i++) {
                        if (aItemData[i].Osamt == '') {
                            var sMessage = "Please fill the O/S Amount to Submit.";
                            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                                .length;
                            sap.m.MessageBox.error(sMessage, {
                                styleClass: bCompact ? "sapUiSizeCompact" : "",
                            });
                            return;
                        }
                    }
                }

                aItemData = [];

                //Attachments
                var oUploadCollection = this.getView().byId("UploadCollection");
                var cFiles = oUploadCollection.getItems().length;
                var uploadInfo = cFiles + " file(s)";
                //Remove deleted Attachments
                // var UI_items = oUploadCollection.getItems();
                // var oModelData = this.getView().getModel("ProjectData").getData();
                // if (oModelData.Attachments.length > 0) {
                //     for (var i = 0; i < oModelData.Attachments.length; i++) {
                //         var attachFound = false;
                //         var oModelData_fileName = oModelData.Attachments[i].Fname;
                //         for (var j = 0; j < UI_items.length; j++) {
                //             if (oModelData.Attachments[i].Fname == UI_items[j].getFileName()) {
                //                 attachFound = true;
                //             }
                //         }
                //         if (attachFound == false) {
                //             oModelData.Attachments.splice(i, 1);
                //         }
                //     }
                // }
                //Remove deleted Attachments
                var UI_items = oUploadCollection.getItems();
                var oModelData = this.getView().getModel("ProjectData").getData();

                if (oModelData.Attachments.length > 0) {

                    for (var i = oModelData.Attachments.length - 1; i >= 0; i--) {

                        var attachFound = false;

                        for (var j = 0; j < UI_items.length; j++) {

                            if (oModelData.Attachments[i].Fname === UI_items[j].getFileName()) {
                                attachFound = true;
                                break;
                            }
                        }

                        if (!attachFound) {
                            oModelData.Attachments.splice(i, 1);
                        }
                    }
                }

                console.log("Final Attachments :", oModelData.Attachments);
                console.log("Final Count :", oModelData.Attachments.length);

                //final attachment list - to be pushed with payload
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                var aFinalAttachArray = [];
                for (var k = 0; k < oModelData.Attachments.length; k++) {
                    var aAttachObj = {
                        Reqid: sReqId,
                        Pernr: this.getView().getModel("ResignLocalMDL").getProperty("/Pernr"),
                        FileName: oModelData.Attachments[k].Fname,
                        MimeType: oModelData.Attachments[k].Ftype,
                        Value: oModelData.Attachments[k].Fdata
                    };
                    aFinalAttachArray.push(aAttachObj);
                }
                oHeadData.Attachments = aFinalAttachArray;
                oHeadData.Feedback = this.getView().getModel("FeedbackMDL").getData().map(function (oItem) {
                        return {
                            Pernr: oHeadData.Pernr,
                            Reqid: sReqId,
                            Qtype: oItem.Qtype,
                            Qtext: oItem.Qtext,
                            Qcomm: (oItem.Qcomm || "").trim()
                        };

                    });
                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/ResignationSet", oHeadData, {
                        success: jQuery.proxy(this._fcreateSuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError1, this)
                    });

            },

            _fcreateSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("ResignLocalMDL").setProperty("/SubmitEnable", true);
                if (response.statusCode == "201") {

                    sap.m.MessageBox.success("Request: " + sReqId + " submitted and sent for approval", {
                        title: "Success",
                        actions: [MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            //if (oAction === "OK") {
                            if (oAction === MessageBox.Action.OK) {
                                that.onPressCancel(); //clearing the fields,post submission
                                that.fGetHeaderCall();
                                // Refresh entire application
                            window.location.reload();
                            }
                        }
                    });

                } else {
                    sap.m.MessageBox.error("Error Occured at backend", {
                        title: "Error"
                    });
                }
            },

            //Clear Fields
            onPressCancel: function () {
                //reset header details
                that.getView().getModel("ResignLocalMDL").setProperty("/Appty", "");
                that.getView().getModel("ResignLocalMDL").setProperty("/Diast", "NA");
                that.getView().byId("idDisciplinaryText").setVisible(false);
                that.getView().getModel("ResignLocalMDL").setProperty("/Diade", "");
                that.getView().getModel("ResignLocalMDL").setProperty("/Regrs", "");
                that.getView().getModel("ResignLocalMDL").setProperty("/Erlrq", "No");
                that.getView().getModel("ResignLocalMDL").setProperty("/Erldt", null);
                that.getView().byId("idRequestedRelievingDate").setVisible(false);
                // that.getView().getModel("ResignLocalMDL").setProperty("/Rqcmt", "");
                that.getView().byId("idCheckBoxDeclar1").setSelected(false);
                that.getView().byId("idCheckBoxDeclar2").setSelected(false);
                that.getView().byId("idCheckBoxDeclar3").setSelected(false);
                that.getView().byId("idCheckBoxDeclar4").setSelected(false);
                that.getView().byId("idCheckBoxDeclar5").setSelected(false);
                that.getView().byId("idCheckBoxDeclar").setSelected(false);

                that._onInitAppData(); //reset items of table

                //reset items of Attachment
                var oUploadCollection = that.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = that.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            //Other Pernr Logic (internal function)
            _fnDisplayOtherPernr: function (otherUser) {
                if (otherUser.trim() !== "") {
                    sOthersPerrn = otherUser;
                    this.getView().byId("idOthersSwitchUserBtn").setType("Emphasized");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Transparent");
                    this.resetPageData();
                } else {
                    MessageToast.show("Enter Employee Number");
                }

            },

            onPressSelfUser: function (oEvent) {
                if (oEvent.getSource().getType() !== "Emphasized") {
                    sOthersPerrn = "";
                    // oGlobalModel = this.getView().getModel("oGlobalModel");
                    // this.getView().getModel("oGlobalModel").setProperty("/OtherPernr", sOthersPerrn);
                    this.getView().byId("idOthersSwitchUserBtn").setType("Transparent");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Emphasized");
                    this.resetPageData();
                } else {
                    MessageToast.show("Already in self mode");
                }
            },

            resetPageData: function () {
                sReqId = "";

                var oBackEndModel = this.getOwnerComponent().getModel();
                // sap.ui.core.BusyIndicator.show();

                oBackEndModel.read("/ResignationSet(Reqid='" + sReqId + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                    urlParameters: {
                        "$expand": "Loans"
                    },
                    success: (this._fGetHeaderSuccess),
                    error: (this._fBackEndInvocationError)
                });


            },

            //Sections
            onChangeSection: function (oEvent) {

                //hide Cancel History Button
                this.getView().byId("idHistoryBtnCancel").setVisible(false);
                this.getView().byId("idClaimHistoryTable").removeSelections();


                var oTitle = oEvent.getParameters().section._sInternalTitle;
                if (oTitle == "Create Request" || oTitle == "CREATE REQUEST") {
                    this.getView().byId("idBtnSubmit").setVisible(true);
                    this.getView().byId("idBtnCancel").setVisible(true);
                }

                if (oTitle == "Claim History" || oTitle == "CLAIM HISTORY") {
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    this.getView().byId("idBtnCancel").setVisible(false);

                    // var oBackEndModel = this.getOwnerComponent().getModel();
                    // // sap.ui.core.BusyIndicator.show();

                    // var cFilters = [];
                    // if (sOthersPerrn !== "") {
                    //     cFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sOthersPerrn));
                    // } else { //Pernr
                    //     cFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                    // }

                    // //Loan List (Table) - Read call
                    // oBackEndModel.read("/ResignationSet()", {
                    //     filters: cFilters,
                    //     success: (that._fGetHistoryListSuccess),
                    //     error: (that._fBackEndInvocationError)
                    // });


                    that._fnHistoryGetCall();
                }

            },

            _fnHistoryGetCall: function () {
                var oBackEndModel = this.getOwnerComponent().getModel();
                // sap.ui.core.BusyIndicator.show();

                var cFilters = [];
                if (sOthersPerrn !== "") {
                    cFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sOthersPerrn));
                } else { //Pernr
                    cFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
                }

                //Loan List (Table) - Read call
                oBackEndModel.read("/ResignationSet()", {
                    filters: cFilters,
                    success: (that._fGetHistoryListSuccess),
                    error: (that._fBackEndInvocationError)
                });
            },

            _fGetHistoryListSuccess: function (oData) {
                // sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("ResignHistoryModel").setData(oData.results);
                that.getView().getModel("ResignHistoryModel").updateBindings();
            },

            //History - Selection of item from History Table
            onPressItem: function (oEvent) {
                var sSelItem = oEvent.getParameters("selectedItem").listItem.getBindingContext("ResignHistoryModel").getObject();
                sSelReqID = sSelItem.Reqid;
                sSelPernr = sSelItem.Pernr;
                if ((sSelItem.Rqsts == "R") || (sSelItem.Rqsts == "WP") || (sSelItem.Rqsts == "WA")) { //Pending
                    this.getView().byId("idHistoryBtnCancel").setVisible(false);
                } else {
                    this.getView().byId("idHistoryBtnCancel").setVisible(true);
                }
            },
            //Withdraw Request
            onPressWithdraw: function () {

                var dialog = new Dialog({
                    title: 'Confirmation',
                    type: 'Message',
                    // content: new Text({ text: 'Are you sure you want to Withdraw the request?' }),
                    content: [
                        new sap.m.Label({
                            text: 'Are you sure you want to Withdraw the request?',
                            labelFor: 'rejectDialogTextarea'
                        }),
                        new sap.m.TextArea('rejectDialogTextarea', {
                            width: '100%',
                            placeholder: 'Comments',
                            valueStateText: "Please fill to withdraw the request.",
                            maxLength: 500,
                            showExceededText: true
                        })
                    ],
                    beginButton: new Button({
                        type: ButtonType.Emphasized,
                        text: 'Withdraw',
                        press: function () {

                            self._sWdComments = sap.ui.getCore().byId('rejectDialogTextarea').getValue();

                            if (self._sWdComments.trim() == "") {
                                sap.ui.getCore().byId('rejectDialogTextarea').setValueState("Error");
                            } else {
                                sap.ui.getCore().byId('rejectDialogTextarea').setValueState("None");

                                var oGIPDataHistData = {};
                                oGIPDataHistData.Reqid = sSelReqID;

                                //Payload for Cancel
                                var oTemp_JSON = new JSONModel({
                                    "Reqid": sSelReqID,
                                    "Pernr": sSelPernr,
                                    "Wdcmt": self._sWdComments
                                });

                                var oBackEndModel = that.getOwnerComponent().getModel();
                                oBackEndModel.setUseBatch(false);
                                sap.ui.core.BusyIndicator.show(0);

                                oBackEndModel.update(
                                    "/ResignationSet(Reqid='" + sSelReqID + "',Pernr='" + sSelPernr + "',OtherPernr='')", oTemp_JSON.getData(), {
                                        success: jQuery.proxy(that._fWithdrawSuccess, that),
                                        error: jQuery.proxy(that._fBackEndInvocationError, that)
                                    });
                                dialog.close();
                            }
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

            _fWithdrawSuccess: function () {
                sap.ui.core.BusyIndicator.hide(0);
                var mText;
                mText = "Resignation withdrawal request has been submitted successfully.";
                MessageBox.information(mText, {
                    actions: [MessageBox.Action.OK],
                    emphasizedAction: MessageBox.Action.OK,
                    onClose: function (sAction) {
                        if (sAction === "OK") {
                            that._fnHistoryGetCall();
                            return;
                        }
                    }
                });

            },

            onPressReqID: function (oEvent) {
                var sReqid = oEvent.oSource.mProperties.text;
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("DisplayVRS", {
                    Reqid: sReqid,
                    sPernr: sPernr
                });
            },

            // Visible on table
            onChangeFlag: function (oEvent) {
                var Changeflag = oEvent.mParameters.selected;
                if (Changeflag == true) {
                    that.getView().byId("idTable").setVisible(false);
                } else {
                    that.getView().byId("idTable").setVisible(true);
                }
            }
        });
    });