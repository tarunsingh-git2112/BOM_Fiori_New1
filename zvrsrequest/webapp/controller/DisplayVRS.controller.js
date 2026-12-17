sap.ui.define(
    [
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
        'sap/m/ButtonType',
        'sap/m/Text',
        "zvrsrequest/model/formatter",
    ],
    function (BaseController, JSONModel, DateFormat, MessageBox, MessageToast, UploadCollectionParameter, ValueHelpDialog, Filter, FilterOperator, Dialog, Button, ButtonType, Text, formatter) {
        "use strict";
        var that, ResignLocalMDL, Reqid, sPernr, LoansModelApplication, AttachModelRequestor;
        return BaseController.extend("zvrsrequest.controller.DisplayVRS", {
            onInit() {
                that = this;
                that.getOwnerComponent().getRouter().getRoute("DisplayVRS").attachPatternMatched(that.onObjectMatched, that);
            },

            onObjectMatched: async function (oEvent) {

                Reqid = oEvent.getParameter('arguments').Reqid;
                sPernr = oEvent.getParameter('arguments').sPernr;

                //Local Model
                ResignLocalMDL = new JSONModel();
                this.getView().setModel(ResignLocalMDL, "ResignLocalMDL");
                ResignLocalMDL.setSizeLimit("10000");

                LoansModelApplication = new JSONModel();
                this.getView().setModel(LoansModelApplication, "LoansModelApplication");
                LoansModelApplication.setSizeLimit("10000");

                AttachModelRequestor = new JSONModel([]);
                this.getView().setModel(AttachModelRequestor, "AttachModelRequestor");

                var oBackEndModel = this.getOwnerComponent().getModel();
                // sap.ui.core.BusyIndicator.show();

                oBackEndModel.read("/ResignationSet(Reqid='" + Reqid + "',Pernr='" + sPernr + "',OtherPernr='')", {
                    urlParameters: {
                        "$expand": "Loans,Attachments"
                    },
                    success: (this._fGetHeaderSuccess),
                    error: (this._fBackEndInvocationError)
                });
            },

            _fGetHeaderSuccess: function (oData) {
                that.getView().getModel("ResignLocalMDL").setData(oData);
                that.getView().getModel("LoansModelApplication").setData(oData.Loans.results);
                that.getView().getModel("AttachModelRequestor").setData(oData.Attachments.results);


            },

            // onattachItemOpen: function (oEvent) {
            //     let attachmentItem = oEvent.getSource().getBindingContext("AttachModelRequestor").getObject();
            //     let Media = attachmentItem.__metadata.media_src;
            //     let attachmentURI = Media.substring(Media.indexOf("/sap/"), Media.length);
            //     window.open(attachmentURI);
            // },


        });
    }
);
