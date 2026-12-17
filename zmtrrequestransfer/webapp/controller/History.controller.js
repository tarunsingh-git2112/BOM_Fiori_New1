sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "zmtrrequestransfer/model/formatter",
    "sap/m/UploadCollectionParameter"

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, MessageToast, MessageBox, formatter, UploadCollectionParameter) {
        "use strict";

        return Controller.extend("zmtrrequestransfer.controller.History", {
            formatter: formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute("History").attachPatternMatched(this._onObjectMatched, this);
            },
            _onObjectMatched: function (oEvent) {
                debugger;
                
                var AttachmentModel = new sap.ui.model.json.JSONModel();
                AttachmentModel.setData([]);
                this.getView().setModel(AttachmentModel, "AttachmentModel");

                this.ReqId = oEvent.getParameter('arguments').RequestId;
                this.PfNo = oEvent.getParameter('arguments').Pernr;
                this.Apptype = oEvent.getParameter('arguments').Apptype;
                this.ApprLevel = oEvent.getParameter('arguments').ApprLevel;

                if (this.Apptype === "Modified") {
                    this.getView().byId("idAtreqid").setVisible(true);
                } else {
                    this.getView().byId("idAtreqid").setVisible(false);
                }

                this._fnCommentBoxVisible();

                var oFilter1 = new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, this.PfNo);
                var oFilter2 = new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.EQ, this.ReqId);
                var aFilter1 = [];
                var mParameters = {};
                aFilter1.push(new sap.ui.model.Filter([oFilter1, oFilter2], true));
                mParameters.filters = [aFilter1];
                this.getOwnerComponent().getModel().read("/AttachmentSet", {
                    filters: [aFilter1],
                    success: function (oData, response) {

                        this.getView().getModel("AttachmentModel").setData(oData.results);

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
            },

            _fnCommentBoxVisible: function () {
                if(this.ApprLevel === "A1") {
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel1", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel1", true);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel2", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel2", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel3", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel3", false);
                } else if(this.ApprLevel === "A2") {
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel1", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel1", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel2", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel2", true);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel3", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel3", false);

                } else if (this.ApprLevel === "A3") {
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel1", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel1", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel2", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel2", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel3", true);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel3", true);

                } else {
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel1", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel1", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel2", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel2", false);
                    this.getView().getModel("oGlobalModel").setProperty("/ALevel3", false);
                    this.getView().getModel("oGlobalModel").setProperty("/AELevel3", false);
                }
            },
            // onPressSubmit: function () {
            //     var self = this;
            //     var oView = self.getView();
            //     var oDialog = new sap.m.Dialog({
            //         title: 'Comment',
            //         type: 'Message',
            //         content: [
            //             new sap.m.Label({
            //                 text: 'Comment',
            //                 labelFor: 'CommentDialogTextarea'
            //             }),
            //             new sap.m.TextArea('CommentDialogTextarea', {
            //                 width: '100%',
            //                 placeholder: 'Add note',
            //                 maxLength: 30,
            //                 showExceededText: true
            //             })
            //         ],
            //         beginButton: new sap.m.Button({

            //             text: 'Approve',
            //             press: function () {
            //                 self._sAprComments = sap.ui.getCore().byId('CommentDialogTextarea').getValue();
            //                 oDialog.close();
            //                 var value = "A";
            //                 self.onUpdatedata(self._sAprComments, value);


            //             }
            //         }),
            //         endButton: new sap.m.Button({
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




            // },
            onUpdatedata: function (comments) {

                var oHeadData = {}, aItemData = [], value = "A";

                oHeadData.Pernr = this.getView().getModel("RotationModel").getProperty("/Pernr");
                oHeadData.Name = this.getView().getModel("RotationModel").getProperty("/Name");
                oHeadData.CadreName = this.getView().getModel("RotationModel").getProperty("/CadreName");
                oHeadData.BranchName = this.getView().getModel("RotationModel").getProperty("/BranchName");
                oHeadData.ZoneName = this.getView().getModel("RotationModel").getProperty("/ZoneName");
                oHeadData.Error = this.getView().getModel("RotationModel").getProperty("/Error");
                var aItemData = {
                    results: []
                };
                aItemData.results.push({
                    "RequestId": this.getView().getModel("oReqModel").getProperty("/RequestId"),
                    "Pernr": this.getView().getModel("oReqModel").getProperty("/Pernr"),
                    "TransferType": this.getView().getModel("oReqModel").getProperty("/TransferType"),
                    "RequestedByPernr": this.getView().getModel("oReqModel").getProperty("/RequestedByPernr"),
                    "RequestStatus": value,
                    "ApprovalStatus": this.getView().getModel("oReqModel").getProperty("/ApprovalStatus"),
                    "Sname": this.getView().getModel("oReqModel").getProperty("/Sname"),
                    "Zzone": this.getView().getModel("oReqModel").getProperty("/Zzone"),
                    "ZoneText": this.getView().getModel("oReqModel").getProperty("/ZoneText"),
                    "Zbranch": this.getView().getModel("oReqModel").getProperty("/Zbranch"),
                    "BranchText": this.getView().getModel("oReqModel").getProperty("/BranchText"),
                    "Zcadre": this.getView().getModel("oReqModel").getProperty("/Zcadre"),
                    "CadreDesignation": this.getView().getModel("oReqModel").getProperty("/CadreDesignation"),
                    "Persk": this.getView().getModel("oReqModel").getProperty("/Persk"),
                    "PerskText": this.getView().getModel("oReqModel").getProperty("/PerskText"),
                    "Age": this.getView().getModel("oReqModel").getProperty("/Age"),
                    "Sbgru": this.getView().getModel("oReqModel").getProperty("/Sbgru"),
                    "Error": this.getView().getModel("oReqModel").getProperty("/Error"),
                    "Zzone1": this.getView().getModel("oReqModel").getProperty("/Zzone1"),
                    "ZoneText1": this.getView().getModel("oReqModel").getProperty("/ZoneText1"),
                    "Zzone2": this.getView().getModel("oReqModel").getProperty("/Zzone2"),
                    "ZoneText2": this.getView().getModel("oReqModel").getProperty("/ZoneText2"),
                    "Zzone3": this.getView().getModel("oReqModel").getProperty("/Zzone3"),
                    "ZoneText3": this.getView().getModel("oReqModel").getProperty("/ZoneText3"),
                    "Zzone4": this.getView().getModel("oReqModel").getProperty("/Zzone4"),
                    "ZoneText4": this.getView().getModel("oReqModel").getProperty("/ZoneText4"),
                    "Zzone5": this.getView().getModel("oReqModel").getProperty("/Zzone5"),
                    "ZoneText5": this.getView().getModel("oReqModel").getProperty("/ZoneText5"),
                    "Zzone6": this.getView().getModel("oReqModel").getProperty("/Zzone6"),
                    "ZoneText6": this.getView().getModel("oReqModel").getProperty("/ZoneText6"),
                    "Zzone7": this.getView().getModel("oReqModel").getProperty("/Zzone7"),
                    "ZoneText7": this.getView().getModel("oReqModel").getProperty("/ZoneText7"),
                    "Zzone8": this.getView().getModel("oReqModel").getProperty("/Zzone8"),
                    "ZoneText8": this.getView().getModel("oReqModel").getProperty("/ZoneText8"),
                    "Zzone9": this.getView().getModel("oReqModel").getProperty("/Zzone9"),
                    "ZoneText9": this.getView().getModel("oReqModel").getProperty("/ZoneText9"),
                    "Zzone10": this.getView().getModel("oReqModel").getProperty("/Zzone10"),
                    "ZoneText10": this.getView().getModel("oReqModel").getProperty("/ZoneText10"),
                    "Zbranch1": this.getView().getModel("oReqModel").getProperty("/Zbranch1"),
                    "BranchText1": this.getView().getModel("oReqModel").getProperty("/BranchText1"),
                    "Zbranch2": this.getView().getModel("oReqModel").getProperty("/Zbranch2"),
                    "BranchText2": this.getView().getModel("oReqModel").getProperty("/BranchText2"),
                    "Zbranch3": this.getView().getModel("oReqModel").getProperty("/Zbranch3"),
                    "BranchText3": this.getView().getModel("oReqModel").getProperty("/BranchText3"),
                    "Zbranch4": this.getView().getModel("oReqModel").getProperty("/Zbranch4"),
                    "BranchText4": this.getView().getModel("oReqModel").getProperty("/BranchText4"),
                    "Zbranch5": this.getView().getModel("oReqModel").getProperty("/Zbranch5"),
                    "BranchText5": this.getView().getModel("oReqModel").getProperty("/BranchText5"),
                    "Zbranch6": this.getView().getModel("oReqModel").getProperty("/Zbranch6"),
                    "BranchText6": this.getView().getModel("oReqModel").getProperty("/BranchText6"),
                    "Zbranch7": this.getView().getModel("oReqModel").getProperty("/Zbranch7"),
                    "BranchText7": this.getView().getModel("oReqModel").getProperty("/BranchText7"),
                    "Zbranch8": this.getView().getModel("oReqModel").getProperty("/Zbranch8"),
                    "BranchText8": this.getView().getModel("oReqModel").getProperty("/BranchText8"),
                    "Zbranch9": this.getView().getModel("oReqModel").getProperty("/Zbranch9"),
                    "BranchText9": this.getView().getModel("oReqModel").getProperty("/BranchText9"),
                    "Zbranch10": this.getView().getModel("oReqModel").getProperty("/Zbranch10"),
                    "BranchText10": this.getView().getModel("oReqModel").getProperty("/BranchText10"),
                    "CityAgglom1": this.getView().getModel("oReqModel").getProperty("/CityAgglom1"),
                    "CityAgglomText1": this.getView().getModel("oReqModel").getProperty("/CityAgglomText1"),
                    "CityAgglom2": this.getView().getModel("oReqModel").getProperty("/CityAgglom2"),
                    "CityAgglomText2": this.getView().getModel("oReqModel").getProperty("/CityAgglomText2"),
                    "CityAgglom3": this.getView().getModel("oReqModel").getProperty("/CityAgglom3"),
                    "CityAgglomText3": this.getView().getModel("oReqModel").getProperty("/CityAgglomText3"),
                    "CityAgglom4": this.getView().getModel("oReqModel").getProperty("/CityAgglom4"),
                    "CityAgglomText4": this.getView().getModel("oReqModel").getProperty("/CityAgglomText4"),
                    "CityAgglom5": this.getView().getModel("oReqModel").getProperty("/CityAgglom5"),
                    "CityAgglomText5": this.getView().getModel("oReqModel").getProperty("/CityAgglomText5"),
                    "CityAgglom6": this.getView().getModel("oReqModel").getProperty("/CityAgglom6"),
                    "CityAgglomText6": this.getView().getModel("oReqModel").getProperty("/CityAgglomText6"),
                    "CityAgglom7": this.getView().getModel("oReqModel").getProperty("/CityAgglom7"),
                    "CityAgglomText7": this.getView().getModel("oReqModel").getProperty("/CityAgglomText7"),
                    "CityAgglom8": this.getView().getModel("oReqModel").getProperty("/CityAgglom8"),
                    "CityAgglomText8": this.getView().getModel("oReqModel").getProperty("/CityAgglomText8"),
                    "CityAgglom9": this.getView().getModel("oReqModel").getProperty("/CityAgglom9"),
                    "CityAgglomText9": this.getView().getModel("oReqModel").getProperty("/CityAgglomText9"),
                    "CityAgglom10": this.getView().getModel("oReqModel").getProperty("/CityAgglom10"),
                    "CityAgglomText10": this.getView().getModel("oReqModel").getProperty("/CityAgglomText10"),
                    "Reason": this.getView().getModel("oReqModel").getProperty("/Reason"),
                    "ReasonText": this.getView().getModel("oReqModel").getProperty("/ReasonText"),
                    "ReqTrType": this.getView().getModel("oReqModel").getProperty("/ReqTrType"),
                    "ReqTrRefReqid": this.getView().getModel("oReqModel").getProperty("/ReqTrRefReqid"),
                    "Approver1Comments": this.getView().getModel("oReqModel").getProperty("/Approver1Comments"),
                    "Approver2Comments": this.getView().getModel("oReqModel").getProperty("/Approver2Comments"),
                    "Approver3Comments": this.getView().getModel("oReqModel").getProperty("/Approver3Comments"),
                    "ZoneCluster": this.getView().getModel("oReqModel").getProperty("/ZoneCluster"),
                })
                oHeadData.Transfer = aItemData;
                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/HeaderSet", oHeadData, {
                    success: jQuery.proxy(this._fvalidateSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });
            },
            _fvalidateSuccess: function (oData) {
                var that = this;
                sap.ui.core.BusyIndicator.hide();
                if (oData.Transfer.results[0].Approver3Comments === "X") {
                    var msg = "Request has been Acknowledged.";
                } else {
                    var msg = "Request has been Forwarded";
                }
                sap.m.MessageBox.success(
                    msg, {
                    title: "Information",
                    actions: [sap.m.MessageBox.Action.OK],
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onNavBack();
                        }
                    }
                });
            },

            _fBackEndInvocationError: function () {
                sap.ui.core.BusyIndicator.hide();


                var data = JSON.parse(error.responseText);
                if (data) {
                    var Mssg = data.error.message.value;
                    sap.m.MessageBox.error(Mssg);
                }

            },

            onPressRejectcall: function (rejecttxt) {
                var that = this;
                sap.ui.core.BusyIndicator.show();
                var value = "R";

                var oHeadData = {}, aItemData = [];

                oHeadData.Pernr = this.getView().getModel("RotationModel").getProperty("/Pernr");
                oHeadData.Name = this.getView().getModel("RotationModel").getProperty("/Name");
                oHeadData.CadreName = this.getView().getModel("RotationModel").getProperty("/CadreName");
                oHeadData.BranchName = this.getView().getModel("RotationModel").getProperty("/BranchName");
                oHeadData.ZoneName = this.getView().getModel("RotationModel").getProperty("/ZoneName");
                oHeadData.Error = this.getView().getModel("RotationModel").getProperty("/Error");

                var aItemData = {
                    results: []
                };

                aItemData.results.push({
                    "RequestId": this.getView().getModel("oReqModel").getProperty("/RequestId"),
                    "Pernr": this.getView().getModel("oReqModel").getProperty("/Pernr"),
                    "TransferType": this.getView().getModel("oReqModel").getProperty("/TransferType"),
                    "RequestedByPernr": this.getView().getModel("oReqModel").getProperty("/RequestedByPernr"),
                    "RequestStatus": value,
                    "ApprovalStatus": this.getView().getModel("oReqModel").getProperty("/ApprovalStatus"),
                    "Sname": this.getView().getModel("oReqModel").getProperty("/Sname"),
                    "Zzone": this.getView().getModel("oReqModel").getProperty("/Zzone"),
                    "ZoneText": this.getView().getModel("oReqModel").getProperty("/ZoneText"),
                    "Zbranch": this.getView().getModel("oReqModel").getProperty("/Zbranch"),
                    "BranchText": this.getView().getModel("oReqModel").getProperty("/BranchText"),
                    "Zcadre": this.getView().getModel("oReqModel").getProperty("/Zcadre"),
                    "CadreDesignation": this.getView().getModel("oReqModel").getProperty("/CadreDesignation"),
                    "Persk": this.getView().getModel("oReqModel").getProperty("/Persk"),
                    "PerskText": this.getView().getModel("oReqModel").getProperty("/PerskText"),
                    "Age": this.getView().getModel("oReqModel").getProperty("/Age"),
                    "Sbgru": this.getView().getModel("oReqModel").getProperty("/Sbgru"),
                    "Error": this.getView().getModel("oReqModel").getProperty("/Error"),
                    "Zzone1": this.getView().getModel("oReqModel").getProperty("/Zzone1"),
                    "ZoneText1": this.getView().getModel("oReqModel").getProperty("/ZoneText1"),
                    "Zzone2": this.getView().getModel("oReqModel").getProperty("/Zzone2"),
                    "ZoneText2": this.getView().getModel("oReqModel").getProperty("/ZoneText2"),
                    "Zzone3": this.getView().getModel("oReqModel").getProperty("/Zzone3"),
                    "ZoneText3": this.getView().getModel("oReqModel").getProperty("/ZoneText3"),
                    "Zzone4": this.getView().getModel("oReqModel").getProperty("/Zzone4"),
                    "ZoneText4": this.getView().getModel("oReqModel").getProperty("/ZoneText4"),
                    "Zzone5": this.getView().getModel("oReqModel").getProperty("/Zzone5"),
                    "ZoneText5": this.getView().getModel("oReqModel").getProperty("/ZoneText5"),
                    "Zzone6": this.getView().getModel("oReqModel").getProperty("/Zzone6"),
                    "ZoneText6": this.getView().getModel("oReqModel").getProperty("/ZoneText6"),
                    "Zzone7": this.getView().getModel("oReqModel").getProperty("/Zzone7"),
                    "ZoneText7": this.getView().getModel("oReqModel").getProperty("/ZoneText7"),
                    "Zzone8": this.getView().getModel("oReqModel").getProperty("/Zzone8"),
                    "ZoneText8": this.getView().getModel("oReqModel").getProperty("/ZoneText8"),
                    "Zzone9": this.getView().getModel("oReqModel").getProperty("/Zzone9"),
                    "ZoneText9": this.getView().getModel("oReqModel").getProperty("/ZoneText9"),
                    "Zzone10": this.getView().getModel("oReqModel").getProperty("/Zzone10"),
                    "ZoneText10": this.getView().getModel("oReqModel").getProperty("/ZoneText10"),
                    "Zbranch1": this.getView().getModel("oReqModel").getProperty("/Zbranch1"),
                    "BranchText1": this.getView().getModel("oReqModel").getProperty("/BranchText1"),
                    "Zbranch2": this.getView().getModel("oReqModel").getProperty("/Zbranch2"),
                    "BranchText2": this.getView().getModel("oReqModel").getProperty("/BranchText2"),
                    "Zbranch3": this.getView().getModel("oReqModel").getProperty("/Zbranch3"),
                    "BranchText3": this.getView().getModel("oReqModel").getProperty("/BranchText3"),
                    "Zbranch4": this.getView().getModel("oReqModel").getProperty("/Zbranch4"),
                    "BranchText4": this.getView().getModel("oReqModel").getProperty("/BranchText4"),
                    "Zbranch5": this.getView().getModel("oReqModel").getProperty("/Zbranch5"),
                    "BranchText5": this.getView().getModel("oReqModel").getProperty("/BranchText5"),
                    "Zbranch6": this.getView().getModel("oReqModel").getProperty("/Zbranch6"),
                    "BranchText6": this.getView().getModel("oReqModel").getProperty("/BranchText6"),
                    "Zbranch7": this.getView().getModel("oReqModel").getProperty("/Zbranch7"),
                    "BranchText7": this.getView().getModel("oReqModel").getProperty("/BranchText7"),
                    "Zbranch8": this.getView().getModel("oReqModel").getProperty("/Zbranch8"),
                    "BranchText8": this.getView().getModel("oReqModel").getProperty("/BranchText8"),
                    "Zbranch9": this.getView().getModel("oReqModel").getProperty("/Zbranch9"),
                    "BranchText9": this.getView().getModel("oReqModel").getProperty("/BranchText9"),
                    "Zbranch10": this.getView().getModel("oReqModel").getProperty("/Zbranch10"),
                    "BranchText10": this.getView().getModel("oReqModel").getProperty("/BranchText10"),
                    "CityAgglom1": this.getView().getModel("oReqModel").getProperty("/CityAgglom1"),
                    "CityAgglomText1": this.getView().getModel("oReqModel").getProperty("/CityAgglomText1"),
                    "CityAgglom2": this.getView().getModel("oReqModel").getProperty("/CityAgglom2"),
                    "CityAgglomText2": this.getView().getModel("oReqModel").getProperty("/CityAgglomText2"),
                    "CityAgglom3": this.getView().getModel("oReqModel").getProperty("/CityAgglom3"),
                    "CityAgglomText3": this.getView().getModel("oReqModel").getProperty("/CityAgglomText3"),
                    "CityAgglom4": this.getView().getModel("oReqModel").getProperty("/CityAgglom4"),
                    "CityAgglomText4": this.getView().getModel("oReqModel").getProperty("/CityAgglomText4"),
                    "CityAgglom5": this.getView().getModel("oReqModel").getProperty("/CityAgglom5"),
                    "CityAgglomText5": this.getView().getModel("oReqModel").getProperty("/CityAgglomText5"),
                    "CityAgglom6": this.getView().getModel("oReqModel").getProperty("/CityAgglom6"),
                    "CityAgglomText6": this.getView().getModel("oReqModel").getProperty("/CityAgglomText6"),
                    "CityAgglom7": this.getView().getModel("oReqModel").getProperty("/CityAgglom7"),
                    "CityAgglomText7": this.getView().getModel("oReqModel").getProperty("/CityAgglomText7"),
                    "CityAgglom8": this.getView().getModel("oReqModel").getProperty("/CityAgglom8"),
                    "CityAgglomText8": this.getView().getModel("oReqModel").getProperty("/CityAgglomText8"),
                    "CityAgglom9": this.getView().getModel("oReqModel").getProperty("/CityAgglom9"),
                    "CityAgglomText9": this.getView().getModel("oReqModel").getProperty("/CityAgglomText9"),
                    "CityAgglom10": this.getView().getModel("oReqModel").getProperty("/CityAgglom10"),
                    "CityAgglomText10": this.getView().getModel("oReqModel").getProperty("/CityAgglomText10"),
                    "Reason": this.getView().getModel("oReqModel").getProperty("/Reason"),
                    "ReasonText": this.getView().getModel("oReqModel").getProperty("/ReasonText"),
                    "ReqTrType": this.getView().getModel("oReqModel").getProperty("/ReqTrType"),
                    "ReqTrRefReqid": this.getView().getModel("oReqModel").getProperty("/ReqTrRefReqid"),
                    "Approver1Comments": this.getView().getModel("oReqModel").getProperty("/Approver1Comments"),
                    "Approver2Comments": this.getView().getModel("oReqModel").getProperty("/Approver2Comments"),
                    "Approver3Comments": this.getView().getModel("oReqModel").getProperty("/Approver3Comments"),
                })
                oHeadData.Transfer = aItemData;
                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/HeaderSet", oHeadData, {
                    success: jQuery.proxy(this._fvalidateReject, this),
                    error: jQuery.proxy(this.onfunctionerror, this)
                });
            },

            _fvalidateReject: function () {
                var that = this;
                sap.ui.core.BusyIndicator.hide();
                sap.m.MessageBox.success(
                    "Request has been Rejected", {
                    title: "Information",
                    actions: [sap.m.MessageBox.Action.OK],
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onNavBack();
                        }
                    }
                });
            },

            onfunctionerror: function (mesg) {
                var that = this;
                sap.m.MessageBox.error(
                    mesg, {
                    title: "Information",
                    actions: [sap.m.MessageBox.Action.OK],
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onNavBack();
                        }
                    }
                });
            },
            // onPressCancel: function () {
            //     var self = this;
            //     var oView = self.getView();
            //     var oDialog = new sap.m.Dialog({
            //         title: 'Reject',
            //         type: 'Message',
            //         content: [
            //             new sap.m.Label({
            //                 text: 'Reject Reason',
            //                 labelFor: 'rejectDialogTextarea'
            //             }),
            //             new sap.m.TextArea('rejectDialogTextarea', {
            //                 width: '100%',
            //                 placeholder: 'Add note',
            //                 maxLength: 30,
            //                 showExceededText: true
            //             })
            //         ],
            //         beginButton: new sap.m.Button({
            //             type: sap.m.ButtonType.Reject,
            //             text: 'Reject',
            //             press: function () {
            //                 self._sAprComments = sap.ui.getCore().byId('rejectDialogTextarea').getValue();
            //                 oDialog.close();
            //                 self.onPressRejectcall(self._sAprComments);
            //             }
            //         }),
            //         endButton: new sap.m.Button({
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
            // },
            onNavBack: function () {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("RouteView1");
            }
        });
    });
