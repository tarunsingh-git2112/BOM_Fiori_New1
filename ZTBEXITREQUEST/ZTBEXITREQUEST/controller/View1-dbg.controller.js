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
            sPernr,
            sReqId,
            bSwitchUser,
            oBackEndModel,
            oViewModel,
            oHeaderMDL,
            oExitDetailsMDL,
            oExitReasonMDL,
            oAdvancesMDL,
            oSelectMDL,
            sIndex,
            oAdvancesAddMDL,
            oFeedbackMDL,
            oAttachmentMDL,
            PreValidateFlag,
            ConfirmFlag,
            ValidateFlag,
            Actions = [],
            Msg;

        return Controller.extend("ztbexitrequest.controller.View1", {

            onInit: function () {
                that = this;
                that.getOwnerComponent().getRouter().getRoute("View1").attachPatternMatched(that.onObjectMatched, that);
            },

            onObjectMatched: async function (oEvent) {

                sReqId = oEvent.getParameter('arguments').ReqId;
                sPernr = oEvent.getParameter('arguments').Pernr;
                bSwitchUser = oEvent.getParameter('arguments').SwitchUser;
                

                if (sReqId == " ") {
                    sReqId = "";
                }

                oBackEndModel = that.getOwnerComponent().getModel();

                oViewModel = new JSONModel({
                    busyPage: false,
                    busyExitDetails: false,
                    DateOfProposedExitVisible: true,
                    DateOfActualExitVisible: true,
                    DateOfActualExitEditable: true,
                    DeceasedDateVisible: false,
                    AddAdvancesTable: true,
                    AdvancesTableLength: 0,
                    AttachmentLength: 0,
                    AdvancesAddTableLength: 0,
                    FeedbackLength: 0,
                    attachBtnInvisible: false,
                    BusyAttachment: false,
                    BusyFeedback: false,
                    BtnVisible: true,        // submit, cancel button visible
                    SUVisible: false,        // SU - Switch User
                    LUVisible: true,           // LU - Login User
                    AttachmentEditable: true
                });
                that.getView().setModel(oViewModel, "ViewModel");

                oHeaderMDL = new JSONModel([]);
                that.getView().setModel(oHeaderMDL, "HeaderMDL");

                oExitDetailsMDL = new JSONModel([]);
                that.getView().setModel(oExitDetailsMDL, "ExitDetailsMDL");

                oExitReasonMDL = new JSONModel([]);
                that.getView().setModel(oExitReasonMDL, "ExitReasonMDL");

                if (bSwitchUser == "true") {
                    var model = [];
                    model.push(
                        {
                            Key: "",
                            Value: ""
                        },
                        {
                            Key: "",
                            Value: ""
                        },
                        {
                            Key: "",
                            Value: ""
                        },
                        {
                            Key: "DEC",
                            Value: "Deceased"
                        }
                    )
                    oExitReasonMDL.oData = model;
                    oExitReasonMDL.refresh();
                }
                else {
                    var model = [];
                    model.push(
                        {
                            Key: "",
                            Value: ""
                        },
                        {
                            Key: "",
                            Value: ""
                        },
                        {
                            Key: "",
                            Value: ""
                        }
                    )
                    oExitReasonMDL.oData = model;
                    oExitReasonMDL.refresh();
                }


                oAdvancesMDL = new JSONModel([]);
                that.getView().setModel(oAdvancesMDL, "AdvancesMDL");

                oSelectMDL = new JSONModel([]);
                that.getView().setModel(oSelectMDL, "SelectMDL");

                oAdvancesAddMDL = new JSONModel([]);
                that.getView().setModel(oAdvancesAddMDL, "AdvancesAddMDL");

                oFeedbackMDL = new JSONModel([]);
                that.getView().setModel(oFeedbackMDL, "FeedbackMDL");

                oAttachmentMDL = new JSONModel([]);
                that.getView().setModel(oAttachmentMDL, "AttachmentMDL");

                await that.fnGetHeaderDetails(sPernr);
                // that.fnGetExitDetails(sReqId, iLoginPernr);
            },

            fnGetHeaderDetails: async function (Pernr) {
                oViewModel.setProperty("/busyPage", true);
                await new Promise((resolve, reject) => {
                    oBackEndModel.read("/EmployeeInfoSet(Pernr=" + Pernr + ",ScreenType='')", {
                        success: function (oData, response) {
                            oHeaderMDL.setData(oData);
                            oViewModel.setProperty("/busyPage", false);
                            that.fnGetExitDetails(sReqId, Pernr);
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

            fnGetExitDetails: async function (sReqId, Pernr) {
                var Deceased;
                if (that.getView().getModel("oGlobalModel").getProperty("/DeceasedCheckBox") == true) {
                    Deceased = "X";
                }
                else {
                    Deceased = "";
                }

                var sTab = "R"
                oViewModel.setProperty("/busyExitDetails", true);
                await new Promise((resolve, reject) => {
                    oBackEndModel.read("/ExitDetails(ReqId='" + sReqId + "',Pernr='" + Pernr + "',Tab='" + sTab + "',Dec='" + Deceased + "')", {
                        urlParameters: {
                            "$expand": "ExitNocSet,Feedback,AttachmentSet"
                        },
                        success: function (oData, response) {
                            oExitDetailsMDL.setData(oData);
                            oAdvancesMDL.setData(oData.ExitNocSet.results);
                            oAttachmentMDL.setData(oData.AttachmentSet.results);
                            oViewModel.setProperty("/AttachmentLength", oData.AttachmentSet.results.length);
                            oViewModel.setProperty("/AdvancesTableLength", oData.ExitNocSet.results.length);
                            for (var i = 0; i < oAdvancesMDL.oData.length; i++) {
                                if (oAdvancesMDL.oData[i].ReqStatus == "X") {
                                    oAdvancesMDL.oData[i].ReqStatusText = "Cleared";
                                }
                                if (oAdvancesMDL.oData[i].ReqStatus == "Y") {
                                    oAdvancesMDL.oData[i].ReqStatusText = "Not Cleared";
                                }
                                if (oAdvancesMDL.oData[i].ReqStatus == "C") {
                                    oAdvancesMDL.oData[i].ReqStatusText = "To be Continued after Exit";
                                }
                            }
                            oFeedbackMDL.setData(oData.Feedback.results);
                            oViewModel.setProperty("/FeedbackLength", oData.Feedback.results.length);
                            if (oExitDetailsMDL.oData.Declaration1 == true) {
                                that.getView().byId("idcb2").setSelected(true);
                                that.getView().byId("idcb3").setSelected(true);
                            }
                            else {
                                that.getView().byId("idcb2").setSelected(false);
                                that.getView().byId("idcb3").setSelected(false);
                            }
                            if (sReqId == "") {
                                oViewModel.setProperty("/DeclarationEditable", true);
                                oViewModel.setProperty("/DateOfActualExitEditable", false);
                                oViewModel.setProperty("/TableEditable", true);
                                var Reqty3 = oData.Reqty.substring(8, 11);
                                var Reqty1 = oData.Reqty.substr(0, 3);
                                var Reqty2 = oData.Reqty.substring(4, 7);
                                if (Reqty3 == "SUP") {
                                    oExitDetailsMDL.oData.ReqtyText = "Superannuation";
                                    oExitReasonMDL.oData[0].Key = "SUP";
                                    oExitReasonMDL.oData[0].Value = "Superannuation";
                                }
                                if (Reqty3 == "TER") {
                                    oExitDetailsMDL.oData.ReqtyText = "Termination";
                                    oExitReasonMDL.oData[0].Key = "TER";
                                    oExitReasonMDL.oData[0].Value = "Termination";
                                }
                                if (Reqty3 == "DIS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Dismissal";
                                    oExitReasonMDL.oData[0].Key = "DIS";
                                    oExitReasonMDL.oData[0].Value = "Dismissal";
                                }
                                if (Reqty3 == "CRS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Compulsory Retirement from Service";
                                    oExitReasonMDL.oData[0].Key = "CRS";
                                    oExitReasonMDL.oData[0].Value = "Compulsory Retirement from Service";
                                }
                                if (Reqty1 == "VRS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Voluntary Retirement from Service";
                                    oExitReasonMDL.oData[1].Key = "VRS";
                                    oExitReasonMDL.oData[1].Value = "Voluntary Retirement from Service";
                                }
                                if (Reqty2 == "RES") {
                                    oExitDetailsMDL.oData.ReqtyText = "Resignation";
                                    oExitReasonMDL.oData[2].Key = "RES";
                                    oExitReasonMDL.oData[2].Value = "Resignation";
                                }

                                if (oData.Reqty == "VRS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Voluntary Retirement from Service";
                                    oExitDetailsMDL.oData.TotalServiceY = "";
                                    oExitDetailsMDL.oData.TotalServiceM = "";
                                    oExitDetailsMDL.oData.TotalServiceD = "";
                                    oExitReasonMDL.oData[1].Key = "VRS";
                                    oExitReasonMDL.oData[1].Value = "Voluntary Retirement from Service";
                                    oViewModel.setProperty("/MinDateOfActualExit", oExitDetailsMDL.oData.AppDate);
                                    var maxDate = new Date(oExitDetailsMDL.oData.AppDate);
                                    maxDate.setDate(oExitDetailsMDL.oData.AppDate.getDate() + 90);
                                    oViewModel.setProperty("/MaxDateOfActualExit", maxDate);
                                    oViewModel.setProperty("/DateOfActualExitEditable", true);
                                }

                                if (oData.Reqty == "RES") {
                                    oExitDetailsMDL.oData.ReqtyText = "Resignation";
                                    oExitDetailsMDL.oData.TotalServiceY = "";
                                    oExitDetailsMDL.oData.TotalServiceM = "";
                                    oExitDetailsMDL.oData.TotalServiceD = "";
                                    oExitReasonMDL.oData[2].Key = "RES";
                                    oExitReasonMDL.oData[2].Value = "Resignation";
                                    oViewModel.setProperty("/MinDateOfActualExit", oExitDetailsMDL.oData.AppDate);
                                    var maxDate = new Date(oExitDetailsMDL.oData.AppDate);
                                    maxDate.setDate(oExitDetailsMDL.oData.AppDate.getDate() + 90);
                                    oViewModel.setProperty("/MaxDateOfActualExit", maxDate);
                                    oViewModel.setProperty("/DateOfActualExitEditable", true);
                                }

                                if (bSwitchUser == "true") {
                                    oViewModel.setProperty("/SUVisible", true);
                                    oViewModel.setProperty("/LUVisible", false);
                                } else if (bSwitchUser == "false") {
                                    oViewModel.setProperty("/SUVisible", true);
                                    oViewModel.setProperty("/LUVisible", false);
                                }

                                oViewModel.setProperty("/BtnVisible", true);

                            } else {

                                oViewModel.setProperty("/DeclarationEditable", false);
                                oViewModel.setProperty("/SUVisible", false);   // already there in login
                                oViewModel.setProperty("/DateOfActualExitEditable", false);
                                oViewModel.setProperty("/DeceasedDateVisible", false);
                                oViewModel.setProperty("/DateOfActualExitVisible", true);
                                oViewModel.setProperty("/DateOfDeathEditable", false);
                                oViewModel.setProperty("/TableEditable", false);
                                oViewModel.setProperty("/AddAdvancesTable", false);
                                oViewModel.setProperty("/attachBtnInvisible", true);
                                oViewModel.setProperty("/AttachmentEditable", false);
                                oViewModel.setProperty("/BtnVisible", false);
                                if (oData.Reqty == "SUP") {
                                    oExitDetailsMDL.oData.ReqtyText = "Superannuation";
                                }
                                if (oData.Reqty == "TER") {
                                    oExitDetailsMDL.oData.ReqtyText = "Termination";
                                }
                                if (oData.Reqty == "DIS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Dismissal";
                                }
                                if (oData.Reqty == "CRS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Compulsory Retirement from Service";
                                }
                                if (oData.Reqty == "VRS") {
                                    oExitDetailsMDL.oData.ReqtyText = "Voluntary Retirement from Service";
                                }
                                if (oData.Reqty == "RES") {
                                    oExitDetailsMDL.oData.ReqtyText = "Resignation";
                                }
                                if (oData.Reqty == "DEC") {
                                    oExitDetailsMDL.oData.ReqtyText = "Deceased";
                                    oViewModel.setProperty("/DeceasedDateVisible", true);
                                    oViewModel.setProperty("/DateOfActualExitVisible", false);
                                }
                            }
                            oAdvancesMDL.refresh();
                            oExitReasonMDL.refresh();
                            oExitDetailsMDL.refresh();
                            oViewModel.refresh();
                            oViewModel.setProperty("/busyExitDetails", false);
                            return resolve(oData);
                        },
                        error: function (error, response) {
                            oViewModel.setProperty("/busyExitDetails", false);
                            sap.m.MessageBox.error(JSON.parse(error.responseText).error.message.value, {
                                actions: [MessageBox.Action.OK],
                                onClose: function (sAction) {
                                    if (JSON.parse(error.responseText).error.message.value == "You have already raised a request, Kindly check History tab.") {
                                        oViewModel.setProperty("/BtnVisible", false);
                                        that.getOwnerComponent().getRouter().navTo("RequestHistory");
                                    }
                                    if (JSON.parse(error.responseText).error.message.value == "Please raise a VRS or Resignation Request from the Application") {
                                        oViewModel.setProperty("/BtnVisible", false);
                                        that.getOwnerComponent().getRouter().navTo("RequestHistory");
                                    }
                                }
                            });
                            return reject(error);
                        }
                    })
                });
            },

            onPressBack: function () {
                that.getOwnerComponent().getRouter().navTo("RequestHistory");
            },

            onSelectExitReason: function (oEvent) {
                if (oExitDetailsMDL.oData.Reqty == "SUP") {
                    oViewModel.setProperty("/DateOfActualExitEditable", false);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "CRS") {
                    oViewModel.setProperty("/DateOfActualExitEditable", false);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "DIS") {
                    oViewModel.setProperty("/DateOfActualExitEditable", false);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "TER") {
                    oViewModel.setProperty("/DateOfActualExitEditable", false);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "VRS") {
                    oViewModel.setProperty("/DateOfActualExitEditable", true);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "RES") {
                    oViewModel.setProperty("/DateOfActualExitEditable", true);
                    oViewModel.setProperty("/DateOfProposedExitVisible", true);
                    oViewModel.setProperty("/DateOfActualExitVisible", true);
                    oViewModel.setProperty("/DeceasedDateVisible", false);
                }
                if (oExitDetailsMDL.oData.Reqty == "DEC") {
                    oViewModel.setProperty("/DateOfProposedExitVisible", false);
                    oViewModel.setProperty("/DateOfActualExitVisible", false);
                    oViewModel.setProperty("/DeceasedDateVisible", true);
                    oViewModel.setProperty("/DateOfDeathEditable", true);
                }
                oViewModel.refresh();
            },

            onChangeActualExitDate: function (oEvent) {
                var ActualExitDate = oEvent.getSource().getDateValue();
                var joiningDate = new Date(oExitDetailsMDL.oData.JoiningDate);
                that.calculateDateDifference(joiningDate, ActualExitDate);
            },

            onChangeDeceasedDate: function (oEvent) {
                var deceasedDate = oEvent.getSource().getDateValue();
                var joiningDate = new Date(oExitDetailsMDL.oData.JoiningDate);
                that.calculateDateDifference(joiningDate, deceasedDate);
            },

            calculateDateDifference(startDate, endDate) {
                let yearsDiff = endDate.getFullYear() - startDate.getFullYear();
                let monthsDiff = endDate.getMonth() - startDate.getMonth();
                let daysDiff = endDate.getDate() - startDate.getDate();

                // Adjust for negative differences
                if (daysDiff < 0) {
                    monthsDiff--;
                    let daysInLastMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0).getDate();
                    daysDiff = daysInLastMonth - startDate.getDate() + endDate.getDate();
                }

                if (monthsDiff < 0) {
                    yearsDiff--;
                    monthsDiff += 12;
                }

                // Adjust for leap years
                var leapYearCounter = 0;
                for (var i = startDate.getFullYear(); i < endDate.getFullYear(); i++) {
                    if (that.isLeapYear(i)) {
                        leapYearCounter++;
                    }
                }
                daysDiff += leapYearCounter;

                // return yearsDiff + " Years " + monthsDiff + " months " + daysDiff + " days";
                oExitDetailsMDL.oData.TotalServiceY = yearsDiff.toString();
                oExitDetailsMDL.oData.TotalServiceM = monthsDiff.toString();
                oExitDetailsMDL.oData.TotalServiceD = daysDiff.toString();
                oExitDetailsMDL.refresh();
            },

            // Function to check if a year is a leap year
            isLeapYear(year) {
                return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
            },

            onPressValueHelp: function (oEvent) {
                sIndex = oEvent.oSource.oPropagatedProperties.oBindingContexts.AdvancesMDL.sPath.split("/")[1];
                if (oAdvancesMDL.oData[sIndex].Continue == "X") {
                    var model = [];
                    model.push(
                        {
                            Key: "X",
                            Value: "Cleared"
                        },
                        {
                            Key: "C",
                            Value: "To be Continued after Exit"
                        }
                    )
                    oSelectMDL.oData = model;
                }
                else {
                    var model = [];
                    model.push(
                        {
                            Key: "X",
                            Value: "Cleared"
                        },
                        {
                            Key: "Y",
                            Value: "Not Cleared"
                        }
                    )
                    oSelectMDL.oData = model;
                }
                oSelectMDL.refresh();
                if (!that.ValueHelpStatus) {
                    that.ValueHelpStatus = sap.ui.xmlfragment("ValueHelpStatus",
                        "ztbexitrequest.fragment.Status", that);
                    that.getView().addDependent(that.ValueHelpStatus);
                }
                that.ValueHelpStatus.open();
            },

            onPressStatus: function (oEvent) {
                oAdvancesMDL.oData[sIndex].ReqStatus = oEvent.getSource().getBindingContext("SelectMDL").getProperty("Key");
                oAdvancesMDL.oData[sIndex].ReqStatusText = oEvent.getSource().getBindingContext("SelectMDL").getProperty("Value");
                oAdvancesMDL.refresh();
                that.ValueHelpStatus.destroy();
                that.ValueHelpStatus = null;
            },

            onPressCancelValueHelp: function (oEvent) {
                that.ValueHelpStatus.destroy();
                that.ValueHelpStatus = null;
            },

            onPressAddTable: function (oEvent) {

                var Model = that.getView().getModel("AdvancesAddMDL").getData();
                Model.push({
                    "Pernr": sPernr,
                    "ReqType": "",
                    "Type": "",
                    "Amount": "",
                    "ReqStatus": "",
                    "Reqcomm": ""
                });
                that.getView().getModel("AdvancesAddMDL").setData(Model);
                oAdvancesAddMDL.refresh();
                oViewModel.setProperty("/AdvancesAddTableLength", oAdvancesAddMDL.oData.length);
                oViewModel.refresh();
            },

            onPressDeleteTable: function (oEvent) {
                var selectedIndex = that.getView().byId("idAdvancesAddDetails").getSelectedIndex();
                var oModel = that.getView().getModel("AdvancesAddMDL");
                var oData = oModel.getData();
                oData.splice(selectedIndex, 1);
                that.getView().getModel("AdvancesAddMDL").setData(oData);
                oAdvancesAddMDL.refresh();
                oViewModel.setProperty("/AdvancesAddTableLength", oAdvancesAddMDL.oData.length);
                oViewModel.refresh();
            },

            onChangeAmount: function (oEvent) {
                var index = oEvent.oSource.oPropagatedProperties.oBindingContexts.AdvancesAddMDL.sPath.split("/")[1];
                var regex = /^[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+)$/;
                if (regex.test(oEvent.getSource().getValue())) {
                    oAdvancesAddMDL.oData[index].Amount = parseFloat(oEvent.getSource().getValue()).toFixed(2);
                }
                else {
                    sap.m.MessageBox.warning("Please enter numeric values only");
                    oAdvancesAddMDL.oData[index].Amount = "";
                }
            },

            onAddAttachment: function (oEvent) {
                oViewModel.setProperty("/BusyAttachment", true);

                var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
                var oUploadCollection = oEvent.getSource();

                // Header Token
                var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
                    name: "x-csrf-token",
                    value: "securityTokenFromModel"
                });
                oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

                if (window.File && window.FileReader && window.FileList && window.Blob) {
                    that.handleFileSelect(oEvent);
                } else {
                    //alert('The File APIs are not fully supported in this browser.');
                }

            },

            handleFileSelect: function (oEvent) {
                var filedata = [];
                var j = 0;
                var files = oEvent.getParameters().files;

                for (var i = 0; i < files.length; i++) {
                    var file = files[i];
                    var reader = new FileReader();

                    reader.onload = function (readerEvt) {
                        var binaryString;
                        if (!readerEvt) {
                            binaryString = reader.content;
                        } else {
                            binaryString = readerEvt.target.result;
                        }
                        var base64 = btoa(binaryString);
                        filedata = {
                            Pernr: sPernr,
                            ReqId: sReqId,
                            FileName: file.name.toString(),
                            MimeType: file.type.toString(),
                            Value: base64,
                            DocType: ""
                        };
                        oAttachmentMDL.oData.push(filedata);
                        oViewModel.setProperty("/BusyAttachment", false);
                    };
                    if (FileReader.prototype.readAsBinaryString === undefined) {
                        FileReader.prototype.readAsBinaryString = function (fileData) {
                            var binary = "";
                            var pt = that;
                            var reader = new FileReader();
                            reader.onload = function (readerEvt) {
                                var bytes = new Uint8Array(reader.result);
                                var length = bytes.byteLength;
                                for (var i = 0; i < length; i++) {
                                    binary += String.fromCharCode(bytes[i]);
                                }
                                pt.content = binary;
                                $(pt).trigger('onload');
                            };
                            reader.readAsArrayBuffer(fileData);
                        };
                    }
                    reader.readAsBinaryString(file);
                    j = j + 1;
                }
            },

            onFileDeleted: function () {

            },

            onFilenameLengthExceed: function () {

            },
            onFileSizeExceed: function () {
                sap.m.MessageBox.error("File Size Exceeded!");
            },
            onTypeMissmatch: function () {

            },
            onUploadComplete: function () {

            },

            onAttachmentItemOpen: function (oEvent) {
                var obj = oEvent.getSource().getBindingContext("AttachmentMDL").getObject();
                if (obj.__metadata) {
                    var Media = obj.__metadata.media_src;
                    var sMedia = Media.substring(Media.indexOf("/sap/"), Media.length);
                    window.open(sMedia);
                } else {
                    const blob = this.base64ToBlob(obj.Value, obj.MimeType);
                    const url = URL.createObjectURL(blob);
                    window.open(url);
                }
            },

            base64ToBlob: function (base64, type) {
                const binStr = atob(base64);
                const len = binStr.length;
                const arr = new Uint8Array(len);
                for (let i = 0; i < len; i++) {
                    arr[i] = binStr.charCodeAt(i);
                }
                return new Blob([arr], { type: type });
            },

            onPreValidate: async function (oEvent) {
                var oUploadCollection = that.getView().byId("UploadCollection"),
                    AttLength = oUploadCollection.getItems().length;

                if (oExitDetailsMDL.oData.ExitDate == null) {
                    Msg = "Kindly enter the exit date to submit the request!";
                    Actions = ["Ok"];
                    await that.fnDeclarationConfirm(Msg, Actions);
                    return ConfirmFlag;
                }

                if (oExitDetailsMDL.oData.Reqty == "DEC" && AttLength == 0) {
                    Msg = "Please attach the files to verify that employee is Deceased!";
                    Actions = ["Ok"];
                    await that.fnDeclarationConfirm(Msg, Actions);
                    return ConfirmFlag;
                }

                if (oAdvancesMDL.oData.length > 0) {
                    for (var i = 0; i < oAdvancesMDL.oData.length; i++) {
                        if (oAdvancesMDL.oData[i].ReqStatus == "Y" || oAdvancesMDL.oData[i].ReqStatus == "") {
                            Msg = "Please clear all your dues before submitting the request!";
                            Actions = ["Ok"];
                            await that.fnDeclarationConfirm(Msg, Actions);
                            return ConfirmFlag;
                        }
                        if (oAdvancesMDL.oData[i].Reqcomm == "") {
                            Msg = "Comments cannot be blank!";
                            Actions = ["Ok"];
                            await that.fnDeclarationConfirm(Msg, Actions);
                            return ConfirmFlag;
                        }
                        if (oAdvancesMDL.oData[i].ReqStatus == "C" && AttLength == 0) {
                            Msg = "Attachment is mandatory if the status 'To be continued after exit' is selected!";
                            Actions = ["Ok"];
                            await that.fnDeclarationConfirm(Msg, Actions);
                            return ConfirmFlag;
                        }
                    }
                }
                if (oAdvancesAddMDL.oData.length > 0) {
                    for (var i = 0; i < oAdvancesAddMDL.oData.length; i++) {
                        if (oAdvancesAddMDL.oData[i].ReqType == "" || oAdvancesAddMDL.oData[i].Type == "" || oAdvancesAddMDL.oData[i].Amount == "" || oAdvancesAddMDL.oData[i].ReqStatus == "" || oAdvancesAddMDL.oData[i].Reqcomm == "") {
                            Msg = "Kindly enter all the advance details in the 'All Other Advances/Liabilites' table to submit the request!";
                            Actions = ["Ok"];
                            await that.fnDeclarationConfirm(Msg, Actions);
                            return ConfirmFlag;
                        }
                        if (oAdvancesAddMDL.oData[i].ReqStatus == "Y") {
                            Msg = "Please clear all your dues before submitting the request!";
                            Actions = ["Ok"];
                            await that.fnDeclarationConfirm(Msg, Actions);
                            return ConfirmFlag;
                        }
                    }
                }
                if (that.getView().byId("idcb1").getSelected() == false || that.getView().byId("idcb2").getSelected() == false || that.getView().byId("idcb3").getSelected() == false) {
                    Msg = "Kindly select the declarations to submit the request!";
                    Actions = ["Ok"];
                    await that.fnDeclarationConfirm(Msg, Actions);
                    return ConfirmFlag;
                }
                if (that.getView().byId("idcb4").getSelected() == false) {
                    Msg = "You have not selected the declaration 'I have pending Officiating / Temporary Salary Allowance to Claim'. /n Do you still want to proceed?";
                    Actions = ["Proceed", "Go Back"];
                    await that.fnDeclarationConfirm(Msg, Actions);
                    return ConfirmFlag;
                }
                else {
                    return true;
                }
            },

            fnDeclarationConfirm: async function (Msg, Actions) {
                await new Promise((resolve, reject) => {
                    sap.m.MessageBox.warning(Msg, {
                        actions: Actions,
                        onClose: async function (sAction) {
                            if (sAction == "Ok") {
                                ConfirmFlag = false;
                            }
                            else if (sAction == "Proceed") {
                                ConfirmFlag = true;
                            }
                            else if (sAction == "Go Back") {
                                ConfirmFlag = false;
                            }
                            return resolve(ConfirmFlag);
                        }
                    })
                })
            },

            onPressSubmit: async function () {
                PreValidateFlag = await that.onPreValidate();
                if (PreValidateFlag) {
                    if (oExitDetailsMDL.oData.Reqty == "DEC") {
                        that.onPressConfirmSubmit();
                    } else {
                        if (!that.Feedbackform) {
                            that.Feedbackform = sap.ui.xmlfragment("Feedbackform",
                                "ztbexitrequest.fragment.Feedbackform", that);
                            that.getView().addDependent(that.Feedbackform);
                        }
                        that.Feedbackform.open();
                    }
                }
                else return;
            },

            onValidate: function () {
                ValidateFlag = false;
                for (var i = 0; i < oFeedbackMDL.oData.length; i++) {
                    if (oFeedbackMDL.oData[i].Qcomm == "") {
                        sap.m.MessageBox.error("Please fill the feedback form to submit the request!");
                        ValidateFlag = true;
                    }
                }
            },

            onPressConfirmSubmit: async function () {
                // try {

                if (oExitDetailsMDL.oData.Reqty !== "DEC") {
                    await that.onValidate();
                    if (ValidateFlag == false) {
                        that.Feedbackform.destroy();
                        that.Feedbackform = null;
                    }
                } else {
                    ValidateFlag = false;
                }
                if (ValidateFlag == false) {
                    oViewModel.setProperty("/busyPage", true);
                    //Generate Req ID
                    var oDateTime = new Date();
                    var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                        pattern: "yyyyMMddHHmmss",
                    });
                    var oDateTime1 = oFormatDate.format(oDateTime);


                    sReqId = "EXT" + oDateTime1 + sPernr;

                    // Advnace tables
                    oExitDetailsMDL.oData.ExitNocSet = oAdvancesMDL.oData;
                    if (oAdvancesAddMDL.oData.length > 0) {
                        for (var i = 0; i < oAdvancesAddMDL.oData.length; i++) {
                            oExitDetailsMDL.oData.ExitNocSet.push(oAdvancesAddMDL.oData[i]);
                        }
                    }
                    for (var i = 0; i < oExitDetailsMDL.oData.ExitNocSet.length; i++) {
                        delete oExitDetailsMDL.oData.ExitNocSet[i].ReqStatusText;
                    }
                    oExitDetailsMDL.refresh();

                    //Attachments
                    var oUploadCollection = that.getView().byId("UploadCollection"),
                        AttLength = oUploadCollection.getItems().length;
                    if (AttLength > 0) {
                        var aFinalAttachArray = [];
                        for (var i = 0; i < oAttachmentMDL.oData.length; i++) {
                            var aAttachObj = {
                                Pernr: oAttachmentMDL.oData[i].Pernr,
                                ReqId: sReqId,
                                FileName: oAttachmentMDL.oData[i].FileName,
                                MimeType: oAttachmentMDL.oData[i].MimeType,
                                Value: oAttachmentMDL.oData[i].Value,
                                DocType: ""
                            };
                            aFinalAttachArray.push(aAttachObj);
                        }
                        oExitDetailsMDL.oData.AttachmentSet = aFinalAttachArray;
                    }

                    delete oExitDetailsMDL.oData.ReqtyText;

                    // Feedback
                    oExitDetailsMDL.oData.Feedback = oFeedbackMDL.oData;
                    oExitDetailsMDL.refresh();

                    var oPayload = {};
                    oPayload = oExitDetailsMDL.oData;
                    oPayload.Pernr = sPernr;
                    oPayload.ReqId = sReqId;
                    oPayload.ScreenType = "INI";
                    oPayload.ExitReqDate = new Date();

                    oBackEndModel.setUseBatch(true);
                    oBackEndModel.create("/ExitDetails()", oPayload, {
                        success: function (oData, response) {
                            oViewModel.setProperty("/busyPage", false);
                            if (response.statusCode == "201") {
                                sap.m.MessageBox.success("Exit Request is submitted successfully!", {
                                    actions: [MessageBox.Action.OK],
                                    onClose: function (sAction) {
                                        that.getOwnerComponent().getRouter().navTo("RequestHistory");
                                    }
                                });
                            }
                        },
                        error: function (error, response) {
                            oViewModel.setProperty("/busyPage", false);
                            sap.m.MessageBox.error(JSON.parse(error.responseText).error.message.value);
                        }
                    });
                }

            },

            onPressCancelFeedback: function () {
                that.Feedbackform.destroy();
                that.Feedbackform = null;
            },

            onPressCancel: function () {
                oAdvancesMDL.oData = [];
                oAdvancesAddMDL.oData = [];
                oAttachmentMDL.oData = [];
                oAdvancesMDL.refresh();
                oAdvancesAddMDL.refresh();
                oAttachmentMDL.refresh();
                that.getView().byId("UploadCollection").removeAllItems();
                that.fnGetHeaderDetails(sPernr);
                // that.fnGetExitDetails(sReqId, iPernr);
            }
        });
    });
