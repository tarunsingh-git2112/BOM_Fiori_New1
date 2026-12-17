/*global location*/
sap.ui.define([
    "zemppersonal/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/routing/History",
    "zemppersonal/model/formatter"
], function (
    BaseController,
    JSONModel,
    History,
    formatter
) {
    "use strict";
    var that;

    return BaseController.extend("zemppersonal.controller.Object", {

        formatter: formatter,

        /* =========================================================== */
        /* lifecycle methods                                           */
        /* =========================================================== */

        /**
         * Called when the worklist controller is instantiated.
         * @public
         */
        onInit : function () {
            // Model used to manipulate control states. The chosen values make sure,
            // detail page is busy indication immediately so there is no break in
            // between the busy indication for loading the view's meta data
            that = this;
            var iOriginalBusyDelay,
                oViewModel = new JSONModel({
                    busy : true,
                    delay : 0
                });

            this.getRouter().getRoute("object").attachPatternMatched(this._onObjectMatched, this);

            // Store original busy indicator delay, so it can be restored later on
            iOriginalBusyDelay = this.getView().getBusyIndicatorDelay();
            this.setModel(oViewModel, "objectView");
            this.getOwnerComponent().getModel().metadataLoaded().then(function () {
                    // Restore original busy indicator delay for the object view
                    oViewModel.setProperty("/delay", iOriginalBusyDelay);
                }
            );
        },

        /* =========================================================== */
        /* event handlers                                              */
        /* =========================================================== */

        /**
         * Event handler when the share in JAM button has been clicked
         * @public
         */
        onShareInJamPress : function () {
            var oViewModel = this.getModel("objectView"),
                oShareDialog = sap.ui.getCore().createComponent({
                    name: "sap.collaboration.components.fiori.sharing.dialog",
                    settings: {
                        object:{
                            id: location.href,
                            share: oViewModel.getProperty("/shareOnJamTitle")
                        }
                    }
                });
            oShareDialog.open();
        },


        /* =========================================================== */
        /* internal methods                                            */
        /* =========================================================== */

        /**
         * Binds the view to the object path.
         * @function
         * @param {sap.ui.base.Event} oEvent pattern match event in route 'object'
         * @private
         */
        _onObjectMatched : function (oEvent) {
            // var sObjectId =  oEvent.getParameter("arguments").objectId;
            // this.getModel().metadataLoaded().then( function() {
            // 	var sObjectPath = this.getModel().createKey("PersonalInfoSet", {
            // 		Pernr :  sObjectId
            // 	});
            // 	this._bindView("/" + sObjectPath);
            // }.bind(this));
            
        var oBackEndModel = this.getOwnerComponent().getModel();
        var InfoDetailLocalMDL = new JSONModel([]);
        this.setModel(InfoDetailLocalMDL, "InfoDetailLocalMDL");
        InfoDetailLocalMDL.setSizeLimit("10000");
        var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
        // var sPernr = fnGetuser.substring(2, 10);
        var sPernr = "00000002";
        this.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", true);
        sap.ui.core.BusyIndicator.show();
        oBackEndModel.read("/PersonalInfoSet(Pernr='" + sPernr + "')", {
            // urlParameters: {
            // 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
            // },
            success: (this._fGetDetailSuccess),
            error: (this._fBackEndInvocationError)
        });
        },
        
        _fGetDetailSuccess: function (oData) {
        sap.ui.core.BusyIndicator.hide();
        that.getView().getModel("InfoDetailLocalMDL").setData(oData);	
    },
    
    _fBackEndInvocationError: function (response) {
        sap.ui.core.BusyIndicator.hide();
        var sMsg;
         if (JSON.parse(response.responseText).error.innererror.errordetails.length > 0) {
             sMsg = JSON.parse(response.responseText).error.innererror.errordetails[0].message;
         
         } else {
        sMsg = response.responseText;
        }
        sap.m.MessageBox.error(sMsg);
    },

    //validate entries for value state
    onPersonalInfoValidate: function () {
        var ValidateFlag = false;
        //Marital Status
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/MaritalStatus")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/MaritalStatusVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/MaritalStatusVs", "Error");
            ValidateFlag = true;
        }
        //Blood Group
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/BloodGroup")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/BloodGroupVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/BloodGroupVs", "Error");
            ValidateFlag = true;
        }
        //Aadhar
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "Error");
            ValidateFlag = true;
        }
        //Pan
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "Error");
            ValidateFlag = true;
        }
        //Category
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/CategoryVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/CategoryVs", "Error");
            ValidateFlag = true;
        }
        //PhoneNo
        if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo")) {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/MobNumberVs", "None");
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/MobNumberVs", "Error");
            ValidateFlag = true;
        }
        //Email
        // if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email")) {
            var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
            if (emailPattern.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email"))) {
                var emailEntered = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email");
                var array = emailEntered.split('@'),
                emailText = array[0],
                emailDomain = array[1];
                if (emailDomain !== "mahabank.co.in" || emailDomain !== "MAHABANK.CO.IN") {
                    this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "None");
                } else {
                    this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
                    ValidateFlag = true;
                }
            // }
        } else {
            this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
            ValidateFlag = true;
        }
    },
    
    //submit button
    onPressSave: function (oEvent) {
        var sMaritalStatus = this.getView().getModel("InfoDetailLocalMDL").getProperty("/MaritalStatus"),
            sBloodGroup = this.getView().getModel("InfoDetailLocalMDL").getProperty("/BloodGroup"),
            sAadharNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo"),
            sPanNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo"),
            sJoinCaste = this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste"),
            sPhoneNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo"),
            sEmail = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email");
    },


        /**
         * Binds the view to the object path.
         * @function
         * @param {string} sObjectPath path to the object to be bound
         * @private
         */
        _bindView : function (sObjectPath) {
            var oViewModel = this.getModel("objectView"),
                oDataModel = this.getModel();

            this.getView().bindElement({
                path: sObjectPath,
                events: {
                    change: this._onBindingChange.bind(this),
                    dataRequested: function () {
                        oDataModel.metadataLoaded().then(function () {
                            // Busy indicator on view should only be set if metadata is loaded,
                            // otherwise there may be two busy indications next to each other on the
                            // screen. This happens because route matched handler already calls '_bindView'
                            // while metadata is loaded.
                            oViewModel.setProperty("/busy", true);
                        });
                    },
                    dataReceived: function () {
                        oViewModel.setProperty("/busy", false);
                    }
                }
            });
        },

        _onBindingChange : function () {
            var oView = this.getView(),
                oViewModel = this.getModel("objectView"),
                oElementBinding = oView.getElementBinding();

            // No data for the binding
            if (!oElementBinding.getBoundContext()) {
                this.getRouter().getTargets().display("objectNotFound");
                return;
            }

            var oResourceBundle = this.getResourceBundle(),
                oObject = oView.getBindingContext().getObject(),
                sObjectId = oObject.Pernr,
                sObjectName = oObject.Pernr;

            oViewModel.setProperty("/busy", false);
            // Add the object page to the flp routing history
            this.addHistoryEntry({
                title: this.getResourceBundle().getText("objectTitle") + " - " + sObjectName,
                icon: "sap-icon://enter-more",
                intent: "#PersonalInfo-display&/PersonalInfoSet/" + sObjectId
            });

            oViewModel.setProperty("/saveAsTileTitle", oResourceBundle.getText("saveAsTileTitle", [sObjectName]));
            oViewModel.setProperty("/shareOnJamTitle", sObjectName);
            oViewModel.setProperty("/shareSendEmailSubject",
            oResourceBundle.getText("shareSendEmailObjectSubject", [sObjectId]));
            oViewModel.setProperty("/shareSendEmailMessage",
            oResourceBundle.getText("shareSendEmailObjectMessage", [sObjectName, sObjectId, location.href]));
        }

    });

}
);