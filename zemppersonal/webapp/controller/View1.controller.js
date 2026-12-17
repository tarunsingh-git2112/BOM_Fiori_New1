/*global location history */
sap.ui.define([
	"zemppersonal/controller/BaseController",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/routing/History",
	"zemppersonal/model/formatter",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast",
	"sap/m/MessageBox",
	"sap/ui/comp/valuehelpdialog/ValueHelpDialog",
	'sap/m/Dialog',
	'sap/m/Button',
	'sap/m/library',
	'sap/m/Text',
	"sap/m/Label",
	"sap/m/TextArea",
	"sap/m/library",
	'sap/ui/layout/form/SimpleForm',

], function (BaseController, JSONModel, History, formatter, Filter, FilterOperator, MessageToast, MessageBox, ValueHelpDialog, Dialog, Button, mobileLibrary, Text, Label, TextArea, MobileLibrary, SimpleForm) {
	"use strict";
	var ButtonType=mobileLibrary.ButtonType;
	//Nailesh
	var that;
	var sPernr;
	var sOthersPerrn;
	var InfoDetailLocalMDL;
	var sMsg1;
	var oServiceModel;
	var oSlug;
	var LangKwnLocalMDL;
	var LangKwnTableMDL;
	var ForeignTLocalMDL;
	var ForeignTTableMDL;
	var VisaLocalMDL;
	var VisaTableMDL;
	var InfoDetailLocalMDLOldValue;
	var AttachdTableMDL;
	var oSelect;
	var oAttachmentJson;
	var attachmentDrop;
	var oLanguageModel;
	var oObjectPage;
	var uploadSuccessForeignT;
	var uploadSuccessVisa;
	var oDialog1;
	var oInItReligionSetModel;
	var CountryModelPhone;
	var CountryVisaModelPhone;

	return BaseController.extend("zemppersonal.controller.View1", {

		formatter: formatter,

		/* =========================================================== */
		/* lifecycle methods                                           */
		/* =========================================================== */

		/**
		 * Called when the worklist controller is instantiated.
		 * @public
		 */
		onInit: function () {
			that = this;

			// IOS Device Submit and Cancel Button handling
			var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

			if (isIOS) {
				var oToolbar = this.byId("idFooterToolbar");
				if (oToolbar) {
					oToolbar.removeAllContent();

					var oHBox = new sap.m.HBox({
						justifyContent: "Center",
						width: "100%",
						items: [
							new sap.m.Button({
								text: "Submit",
								type: "Emphasized",
								visible: "{InfoDetailLocalMDL>/BtnSubmit}",
								press: this.onPressSave.bind(this),
								layoutData: new sap.m.FlexItemData({ styleClass: "iosButtonSpacing" })
							}),

							new sap.m.Button({
								text: "Cancel",
								type: "Ghost",
								visible: "{InfoDetailLocalMDL>/BtnSubmit}",
								press: this.onPressCancel.bind(this),
								layoutData: new sap.m.FlexItemData({ styleClass: "iosButtonSpacing" })
							})
						]
					});

					oToolbar.addContent(oHBox);
				}
			}

			var oViewModel,
				iOriginalBusyDelay;
			oObjectPage = this.getView().byId("ObjectPageLayout");
			InfoDetailLocalMDL = new JSONModel();
			this.setModel(InfoDetailLocalMDL, "InfoDetailLocalMDL");
			InfoDetailLocalMDL.setSizeLimit("10000");

			InfoDetailLocalMDLOldValue = new JSONModel();
			this.getView().setModel(InfoDetailLocalMDLOldValue, "InfoDetailLocalMDLOldValue");
			InfoDetailLocalMDLOldValue.setSizeLimit("10000");

			//LangKnown Model
			oLanguageModel = new JSONModel();
			this.getView().setModel(oLanguageModel, "oLanguageModel");
			oLanguageModel.setSizeLimit("10000");

			//Religion Model for Mobile device
			oInItReligionSetModel = new JSONModel();
			this.getView().setModel(oInItReligionSetModel, "oInItReligionSetModel");
			oInItReligionSetModel.setSizeLimit("10000");

			//Country Model for Mobile device
			CountryModelPhone = new JSONModel();
			this.getView().setModel(CountryModelPhone, "CountryModelPhone");
			CountryModelPhone.setSizeLimit("10000");

			//Country Visa Model for Mobile device
			CountryVisaModelPhone = new JSONModel();
			this.getView().setModel(CountryVisaModelPhone, "CountryVisaModelPhone");
			CountryVisaModelPhone.setSizeLimit("10000");

			//Dynamic Dropdown for attachment
			oSelect = this.getView().byId("idAttachmentLabel");
			attachmentDrop = {
				"results": []
			};
			oAttachmentJson = new JSONModel(attachmentDrop);

			sMsg1 = "";
			var obj = {
				"Attachments": []
			};

			var oModel = new JSONModel(obj);
			this.getView().setModel(oModel, "ProjectData");

			//ForeignT Attachment
			var obj2 = {
				"Attachments": []
			};
			var oModel2 = new JSONModel(obj2);
			this.getView().setModel(oModel2, "ProjectData2");

			//Visa Attachment
			var obj3 = {
				"Attachments": []
			};

			var oModel3 = new JSONModel(obj3);
			this.getView().setModel(oModel3, "ProjectData3");
			oServiceModel = this.getOwnerComponent().getModel();

			//intimate user for Personal info attachment upload
			var sEmptyUC = [];
			AttachdTableMDL = new JSONModel([]);
			AttachdTableMDL.setData(sEmptyUC);
			that.getView().setModel(AttachdTableMDL, "AttachdTableMDL");

			// oTable = this.byId("table");

			// Put down worklist table's original value for busy indicator delay,
			// so it can be restored later on. Busy handling on the table is
			// taken care of by the table itself.
			// iOriginalBusyDelay = oTable.getBusyIndicatorDelay();
			// keeps the search state
			// this._aTableSearchState = [];

			// Model used to manipulate control states
			oViewModel = new JSONModel({
				worklistTableTitle: this.getResourceBundle().getText("worklistTableTitle"),
				saveAsTileTitle: this.getResourceBundle().getText("saveAsTileTitle", this.getResourceBundle().getText("worklistViewTitle")),
				shareOnJamTitle: this.getResourceBundle().getText("worklistTitle"),
				shareSendEmailSubject: this.getResourceBundle().getText("shareSendEmailWorklistSubject"),
				shareSendEmailMessage: this.getResourceBundle().getText("shareSendEmailWorklistMessage", [location.href]),
				tableNoDataText: this.getResourceBundle().getText("tableNoDataText"),
				tableBusyDelay: 0
			});
			this.setModel(oViewModel, "worklistView");

			// Make sure, busy indication is showing immediately so there is no
			// break after the busy indication for loading the view's meta data is
			// ended (see promise 'oWhenMetadataIsLoaded' in AppController)
			// oTable.attachEventOnce("updateFinished", function() {
			// 	// Restore original busy indicator delay for worklist's table
			// 	oViewModel.setProperty("/tableBusyDelay", iOriginalBusyDelay);
			// });
			// Add the worklist page to the flp routing history
			this.addHistoryEntry({
				title: this.getResourceBundle().getText("worklistViewTitle"),
				icon: "sap-icon://table-view",
				intent: "#PersonalInfo-display"
			}, true);

			var InfoDetailLocalMDL = new JSONModel([]);
			this.setModel(InfoDetailLocalMDL, "InfoDetailLocalMDL");
			InfoDetailLocalMDL.setSizeLimit("10000");

			var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
			sPernr = fnGetuser.substring(2, 7);

			//sPernr = "25646";

			this.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/MemTypeEditable", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnVisible", true);

			sOthersPerrn = "";

			// //backend read call to populate initial data
			// var oBackEndModel = this.getOwnerComponent().getModel();

			// sap.ui.core.BusyIndicator.show();
			// oBackEndModel.read("/PersonalInfoSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
			// 	// urlParameters: {
			// 	// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
			// 	// },
			// 	success: (this._fGetDetailSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });

			// //Displaying Header details
			// oBackEndModel.read("/AppHeaderSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
			// 	// urlParameters: {
			// 	// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
			// 	// },
			// 	success: (this._fGetHeaderSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });

			//Language Known Init code changes
			LangKwnLocalMDL = new JSONModel();
			this.getView().setModel(LangKwnLocalMDL, "LangKwnLocalMDL");
			LangKwnLocalMDL.setSizeLimit("10000");
			// this.onSetLangKwnJsonModel();
			// var sEmptyUC = [];
			// LangKwnTableMDL = new JSONModel([]);
			// LangKwnTableMDL.setData(sEmptyUC);
			// that.getView().setModel(LangKwnTableMDL, "LangKwnTableMDL");

			// var aFilters = [];
			// aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
			// var oBackEndModel = this.getOwnerComponent().getModel();
			// // sap.ui.core.BusyIndicator.show();
			// // Language Set Dropdown
			// oBackEndModel.read("/LanguagesSet()", {
			// 	// filters: aFilters,
			// 	success: (this._fGetLanguagesDropdownSetSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });

			// oBackEndModel.read("/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
			// 	// filters: aFilters,
			// 	success: (this._fGetLanguagesKnownSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });

			//Foreign Travel
			ForeignTLocalMDL = new JSONModel();
			this.getView().setModel(ForeignTLocalMDL, "ForeignTLocalMDL");
			ForeignTLocalMDL.setSizeLimit("10000");
			this.onSetForeignTJsonModel();

			var sEmptyUC = [];
			ForeignTTableMDL = new JSONModel([]);
			ForeignTTableMDL.setData(sEmptyUC);
			that.getView().setModel(ForeignTTableMDL, "ForeignTTableMDL");

			// var aFilters2 = [];
			// aFilters2.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
			// aFilters2.push(new sap.ui.model.Filter("Land1", sap.ui.model.FilterOperator.EQ, ""));
			// oBackEndModel.read("/ForeignTourSet()", {
			// 	filters: aFilters,
			// 	success: (this._fGetForeignTSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });

			//Visa
			VisaLocalMDL = new JSONModel();
			this.getView().setModel(VisaLocalMDL, "VisaLocalMDL");
			VisaLocalMDL.setSizeLimit("10000");
			this.onSetVisaJsonModel();

			var sEmptyUC = [];
			VisaTableMDL = new JSONModel([]);
			VisaTableMDL.setData(sEmptyUC);
			that.getView().setModel(VisaTableMDL, "VisaTableMDL");

			if (sap.ui.Device.system.phone) {

				that.getView().byId("idReligionP").setVisible(true);
				that.getView().byId("idCountryForeignTP").setVisible(true);
				that.getView().byId("idCountryVisaP").setVisible(true);
				that.getView().byId("idReligion").setVisible(false);
				that.getView().byId("idCountryForeignT").setVisible(false);
				that.getView().byId("idCountryVisa").setVisible(false);
			}
			else {
				that.getView().byId("idReligionP").setVisible(false);
				that.getView().byId("idCountryForeignTP").setVisible(false);
				that.getView().byId("idCountryVisaP").setVisible(false);
				that.getView().byId("idReligion").setVisible(true);
				that.getView().byId("idCountryForeignT").setVisible(true);
				that.getView().byId("idCountryVisa").setVisible(true);
			}

			// oBackEndModel.read("/VisaInfoSet()", {
			// 	filters: aFilters,
			// 	success: (this._fGetVisaSuccess),
			// 	error: (this._fBackEndInvocationError)
			// });
			this.getCall();
		},

		getCall: function () {
			debugger;
			//backend read call to populate initial data
			var oBackEndModel = this.getOwnerComponent().getModel();
			//Displaying Header details
			oBackEndModel.read("/AppHeaderSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
				success: (this._fGetHeaderSuccess),
				error: (this._fBackEndInvocationError)
			});
		},

		_fGetDetailSuccess: function (oData) {
			sap.ui.core.BusyIndicator.hide();
			// 	var InfoDetailLocalMDL = new JSONModel([]);
			// that.getView().setModel(InfoDetailLocalMDL, "InfoDetailLocalMDL");
			// InfoDetailLocalMDL.setSizeLimit("10000");
			InfoDetailLocalMDL = that.getModel("InfoDetailLocalMDL");
			that.getView().getModel("InfoDetailLocalMDL").setData(oData);
			var sEmail = that.getView().getModel("InfoDetailLocalMDL").getProperty("/Email");
			sEmail = sEmail.toLowerCase();
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/Email", sEmail);
			var sPhoneNo = that.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo");

			var sPhoneTrimmed = sPhoneNo.slice(-10);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/PhoneNo", sPhoneTrimmed);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/AppName", "");

			that.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", false);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/MemTypeEditable", true);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/MemAmtEditable", true);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnEditable", true);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnSubmit", false);
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/FileUploadVisible", false);
			//	sPernr = "00013859";
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/Pernr", sPernr);

			//need older values to validate attachments
			InfoDetailLocalMDLOldValue = that.getView().getModel("InfoDetailLocalMDLOldValue");
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/AadharNo", oData.AadharNo);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/PanNo", oData.PanNo);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/PassportNo", oData.PassportNo);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/VoterId", oData.VoterId);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/DriverLicId", oData.DriverLicId);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Konfe", oData.Konfe);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Gesch", oData.Gesch);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/JoinCaste", oData.JoinCaste);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/ActualCaste", oData.ActualCaste);


			//to check level one and level three items in workflow
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/MaritalStatus", oData.MaritalStatus);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/BloodGroup", oData.BloodGroup);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Ktext", oData.Ktext);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/JoinSubCategory", oData.JoinSubCategory);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/ActualSubCategory", oData.ActualSubCategory);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/IdentityM1", oData.IdentityM1);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/PhoneNo", oData.PhoneNo);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Email", oData.Email);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/PranNo", oData.PranNo);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Vehicle_4w", oData.Vehicle_4w);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/VehicleType2", oData.VehicleType2);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/Vehicle_2w", oData.Vehicle_2w);
			that.getView().getModel("InfoDetailLocalMDLOldValue").setProperty("/VehicleType1", oData.VehicleType1);

		},

		_fGetHeaderSuccess: function (oData) {
			debugger;
			// var	InfoDetailHeaderLocalMDL = that.getModel("InfoDetailHeaderLocalMDL");
			var url = window.location.href.split('#')[0];
			if ((oData.Status_otp == "LOGOUT") && (sap.ui.Device.system.phone) || (oData.Status_otp == "LOGOUT") && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (oData.Status_otp == "LOGOUT") && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
				that.OTP();
			} else {
				//backend read call to populate initial data
				sPernr = oData.Pernr;
				var oBackEndModel = that.getOwnerComponent().getModel();
				sap.ui.core.BusyIndicator.show();
				oBackEndModel.read("/PersonalInfoSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
					// urlParameters: {
					// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
					// },
					success: (that._fGetDetailSuccess),
					error: (that._fBackEndInvocationError)
				});

				var aFilters = [];
				aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
				var oBackEndModel = that.getOwnerComponent().getModel();
				// sap.ui.core.BusyIndicator.show();
				// Language Set Dropdown
				oBackEndModel.read("/LanguagesSet()", {
					// filters: aFilters,
					success: (that._fGetLanguagesDropdownSetSuccess),
					error: (that._fBackEndInvocationError)
				});

				oBackEndModel.read("/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
					// filters: aFilters,
					success: (that._fGetLanguagesKnownSuccess),
					error: (that._fBackEndInvocationError)
				});

				oBackEndModel.read("/ForeignTourSet()", {
					filters: aFilters,
					success: (that._fGetForeignTSuccess),
					error: (that._fBackEndInvocationError)
				});

				oBackEndModel.read("/VisaInfoSet()", {
					filters: aFilters,
					success: (that._fGetVisaSuccess),
					error: (that._fBackEndInvocationError)
				});

				var InfoDetailHeaderLocalMDL = new JSONModel([]);
				that.setModel(InfoDetailHeaderLocalMDL, "InfoDetailHeaderLocalMDL");
				InfoDetailHeaderLocalMDL.setSizeLimit("10000");
				that.getView().getModel("InfoDetailHeaderLocalMDL").setData(oData);

				var sHeaderPernr = sPernr;
				that.getView().getModel("InfoDetailHeaderLocalMDL").setProperty("/Pernr", sHeaderPernr);
				if (sOthersPerrn !== "") {
					that.getView().getModel("InfoDetailHeaderLocalMDL").setProperty("/Pernr", sOthersPerrn);
				}
			}
		},

		//Navigate to Home Page
		onNavToHomePage: function () {
			var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
			oCrossAppNavigator.isIntentSupported(["Shell-home"])
				.done(function (aResponses) { })
				.fail(function () { });
			var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
				target: {
					shellHash: "#Shell-home"
					// semanticObject: "Shell",
					// action: "home"
				}

			}));

			var url = window.location.href.split('#')[0] + hash;
			// sap.m.URLHelper.redirect(url, true);
			sap.m.URLHelper.redirect(url);
		},

		OTP: function () {
			var self = this;
			var oView = self.getView();
			var oDialog = new Dialog({
				title: '',
				type: 'Message',
				content: [
					new Text({
						text: 'Validate Captcha and OTP',
						labelFor: 'sOTP'
					}),
				],
				beginButton: new Button({
					type: MobileLibrary.ButtonType.Yes,
					text: 'OK',
					press: function () {
						oDialog.destroy();
						that._fOTPSuccess();
					}
				}),
				endButton: new Button({
					text: 'Back',
					press: function () {
						that.onNavToHomePage();
						oDialog.destroy();
						// oDialog.close();
					}
				}),
				afterClose: function () {
					oDialog.destroy();
				}
			});
			oDialog.open();
		},

		_fOTPSuccess: function () {
			sap.ui.core.BusyIndicator.hide();

			var self = that;
			var oView = self.getView();

			oDialog1 = new Dialog({
				title: 'Validate your Captcha and OTP',
				contentWidth: "70%",
				contentHeight: "70%",
				content: [
					new SimpleForm({
						title: 'Validate your Captcha',
						layout: "ResponsiveGridLayout",
						editable: false,
						labelSpanXL: 3,
						labelSpanL: 3,
						labelSpanM: 3,
						labelSpanS: 12,
						adjustLabelSpan: true,
						emptySpanXL: 4,
						emptySpanL: 4,
						emptySpanM: 4,
						emptySpanS: 0,
						columnsXL: 1,
						columnsL: 1,
						columnsM: 1,
						singleContainerFullSize: false,
						content: [
							new TextArea({
								editable: false,
								id: 'generatecaptcha',
							}),
							new Button({
								text: 'Refresh',
								width: '80%',
								id: 'idRefresh',
								press: function () {
									sap.ui.getCore().byId("idEotp").setVisible(false);
									sap.ui.getCore().byId("sOTP").setVisible(false);
									sap.ui.getCore().byId("idValidate").setVisible(false);
									sap.ui.getCore().byId("captchacheck").setValue("");
									var alpha = new Array("A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
										"K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
										"U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d",
										"e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
										"o", "p", "q", "r", "s", "t", "u", "v", "w", "x",
										"y", "z");
									for (var i = 0; i < 6; i++) {
										var a = alpha[Math.floor(Math.random() * alpha.length)];
										var b = Math.ceil(Math.random() * 10) + "";
										var c = alpha[Math.floor(Math.random() * alpha.length)];
										var d = alpha[Math.floor(Math.random() * alpha.length)];
										var e = Math.ceil(Math.random() * 10) + "";
										var f = alpha[Math.floor(Math.random() * alpha.length)];
										var g = alpha[Math.floor(Math.random() * alpha.length)];
									}
									self.code = a + " " + b + " " + " " + c + " " + d + " " + e + " " + f + " " + g;
									self.bCode = self.code.split(" ").join("");
									sap.ui.getCore().byId("generatecaptcha").setValue(self.bCode);
								}
							}),
							new Label({
								text: "Please Enter the Captcha"
							}),
							new TextArea('captchacheck', {
								editable: true,
								placeholder: 'Enter Captcha',
								liveChange: function () {
									$('#captchacheck').on("paste", function (e) {
										e.preventDefault();
									});

								}
							}),
							new Button({
								text: 'Check',
								width: '80%',
								id: "idCheck",
								press: function () {
									self.Input1 = sap.ui.getCore().byId("generatecaptcha").getValue();
									self.Input2 = sap.ui.getCore().byId("captchacheck").getValue();
									if (self.Input1 === "") {
										sap.m.MessageBox.error("Please enter the captcha");
									}
									else if (self.Input1 === self.Input2) {
										sap.m.MessageBox.success("Enter captcha is correct", {
											title: "Success",
											actions: [sap.m.MessageBox.Action.OK],
											EmphasizedAction: sap.m.MessageBox.Action.OK,
											onClose: function (oAction) {
												if (oAction === "OK") {
													sap.ui.getCore().byId("captchacheck").setEditable(false);
													sap.ui.getCore().byId("idCheck").setEnabled(false);
													sap.ui.getCore().byId("idRefresh").setEnabled(false);
													var oBackEndModel = that.getOwnerComponent().getModel();
													oBackEndModel.setUseBatch(false);
													sap.ui.core.BusyIndicator.show();

													oBackEndModel.read("/OTPSet(Pernr='" + sPernr + "',OTP_val='')", {
														success: function (oData, response) {
															sap.ui.core.BusyIndicator.hide();
															sap.ui.getCore().byId("idEotp").setVisible(true);
															sap.ui.getCore().byId("sOTP").setVisible(true);
															sap.ui.getCore().byId("idValidate").setVisible(true);
														}.bind(this),
														error: (that._fBackEndInvocationError2)
													});
												}
											}
										});
									}
									else {
										sap.m.MessageBox.error("Enter captcha is wrong", {
											title: "Error",
											actions: [sap.m.MessageBox.Action.OK],
											EmphasizedAction: sap.m.MessageBox.Action.OK,
											onClose: function (oAction) {
												if (oAction === "OK") {
													sap.ui.getCore().byId("captchacheck").setValue("");
												}
											}
										});
									}
								}
							}),
							new Label({
								text: 'Enter Your OTP',
								labelFor: 'otp',
								id: 'idEotp',
								visible: false
							}),
							new TextArea('sOTP', {
								width: '100%',
								placeholder: 'Enter OTP',
								maxLength: 6,
								showExceededText: true,
								visible: false
							})
						]
					}),
				],
				beginButton: new Button({
					type: MobileLibrary.ButtonType.Validate,
					text: 'Validate',
					id: 'idValidate',
					visible: false,
					press: function () {
						self._sOTP = sap.ui.getCore().byId('sOTP').getValue();
						if (self._sOTP == "") {
							sap.m.MessageBox.error("Please the OTP");
							return;
						}
						var regex = /^([0-9]+\.?[0-9]*|\.[0-9]+)$/;
						var sVal = self._sOTP;
						if (regex.test(sVal)) {
							self._sOTP;
						} else {
							sap.m.MessageBox.warning("Incorrect OTP", {
								title: "Information",
								actions: [MessageBox.Action.OK],
								emphasizedAction: sap.m.MessageBox.Action.OK,
								onClose: function (oAction) {
									if (oAction === "OK") {
										var url = window.location.href.split('#')[0];
										if ((url.includes("testbomhrms.bankofmaharashtra.bank.in"))) {
											window.location.href = "https://testbomhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=220";
										}
										if ((url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
											window.location.href = "https://bomstaffhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=420";
										}
									}
								}
							});
							return;
						}
						var oBackEndModel = that.getOwnerComponent().getModel();
						oBackEndModel.setUseBatch(false);
						sap.ui.core.BusyIndicator.show();
						oBackEndModel.read("/OTPSet(Pernr='" + sPernr + "',OTP_val='" + self._sOTP + "')", {
							success: (that._fupdateOTPSuccess),
							error: (that._fBackEndInvocationError2)
						});
						oDialog1.destroy();
						// } else {
						//     sap.m.MessageBox.error("Incorrect OTP", {
						//         title: "Error",
						//         actions: [sap.m.MessageBox.Action.OK],
						//         EmphasizedAction: sap.m.MessageBox.Action.OK,
						//         onClose: function (oAction) {
						//             if (oAction === "OK") {
						//                 window.location.href = "https://testbomhrms.bankofmaharashtra.in:44300/sap/public/bc/icf/logoff?sap-client=220";
						//             }
						//         }
						//     });
						// }
					}
				}),

				endButton: new Button({
					text: 'Cancel',
					press: function () {
						that.onNavToHomePage();
						oDialog1.destroy();
						// oDialog.close();
					}
				}),
				afterClose: function () {
					oDialog1.destroy();
				}
			});

			oDialog1.open();
			that.Captcha();
			that.CaptchaCopy();
		},
		Captcha: function () {
			var self = that;
			var alpha = new Array("A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
				"K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
				"U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d",
				"e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
				"o", "p", "q", "r", "s", "t", "u", "v", "w", "x",
				"y", "z");
			for (var i = 0; i < 6; i++) {
				var a = alpha[Math.floor(Math.random() * alpha.length)];
				var b = Math.ceil(Math.random() * 10) + "";
				var c = alpha[Math.floor(Math.random() * alpha.length)];
				var d = alpha[Math.floor(Math.random() * alpha.length)];
				var e = Math.ceil(Math.random() * 10) + "";
				var f = alpha[Math.floor(Math.random() * alpha.length)];
				var g = alpha[Math.floor(Math.random() * alpha.length)];
			}
			var code = a + " " + b + " " + " " + c + " " + d + " " + e + " " + f + " " + g;
			var bCode = code.split(" ").join("");
			sap.ui.getCore().byId("generatecaptcha").setValue(bCode);
		},

		_fupdateOTPSuccess: function (oData) {
			sap.ui.core.BusyIndicator.hide();
			if (oData.Status == "X") {
				that.getCall();
			}
			else {
				sap.m.MessageBox.error("Incorrect OTP", {
					title: "Error",
					actions: [sap.m.MessageBox.Action.OK],
					EmphasizedAction: sap.m.MessageBox.Action.OK,
					onClose: function (oAction) {
						var url = window.location.href.split('#')[0];
						if ((url.includes("testbomhrms.bankofmaharashtra.bank.in"))) {
							window.location.href = "https://testbomhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=220";
						}
						if ((url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
							window.location.href = "https://bomstaffhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=420";
						}
					}
				});
			}
		},

		CaptchaCopy: function () {
			$('#captchacheck').on("paste", function (e) {
				e.preventDefault();
			});
		},

		_fBackEndInvocationError2: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			var Mssg = oData.responseText.slice(72, 97);
			sap.m.MessageBox.error(Mssg, {
				title: "Error",
				actions: [sap.m.MessageBox.Action.OK],
				EmphasizedAction: sap.m.MessageBox.Action.OK,
				onClose: function (oAction) {
					if (oAction === "OK") {
						that.onNavToHomePage();
						oDialog1.destroy();
					}
				}
			});
		},
		_fBackEndInvocationError: function (response) {
			sap.ui.core.BusyIndicator.hide();
			var sMsg;
			try{
				var oErr=JSON.parse(response.responseText);
				var aDetails=oErr.error.innererror.errordetails;
				sMsg=(aDetails && aDetails.length>0)
				?aDetails[0].message:oErr.error.message.value;
			}catch(e){
				var oXml=new DOMParser().parseFromString(response.responseText,"text/xml");
				var oNode=oXml.getElementsByTagName("message")[0];
				sMsg=oNode?oNode.textContent:response.responseText;
			}
			//if (JSON.parse(response.responseText).error.innererror.errordetails.length > 0) {
				//sMsg = JSON.parse(response.responseText).error.innererror.errordetails[0].message;
				if (sMsg === sMsg1) {
					return;
				}
			//} else {
				//sMsg = response.responseText;
			//}
			sap.m.MessageBox.error(sMsg);
			sMsg1 = sMsg;
			return;
		},

		_fBackEndInvocationError1: function (oData, response) {
			debugger;
			sap.ui.core.BusyIndicator.hide();
			if (oData.Status !== "Success") {
				sap.m.MessageBox.error(oData.Status);
			}
			// var sMsg;
			// if (JSON.parse(response.responseText).error.innererror.errordetails.length > 0) {
			// 	sMsg = JSON.parse(response.responseText).error.innererror.errordetails[0].message;
			// 	if (sMsg === sMsg1) {
			// 		return;
			// 	}
			// } else {
			// 	sMsg = response.responseText;
			// }
			// sap.m.MessageBox.error(sMsg);
			// sMsg1 = sMsg;
		},

		_fGetLanguagesKnownSuccess: function (oData) {
			// if (oData.results.length > 0) {
			// 	that.getView().getModel("LangKwnTableMDL").setData(oData.results);
			// 	that.getView().getModel("LangKwnTableMDL").updateBindings();
			// }
			// //Switch User
			// if (oData.results.length == 0) {
			// 	that.getView().getModel("LangKwnTableMDL").setData(oData.results);
			// 	that.getView().getModel("LangKwnTableMDL").updateBindings();
			// }
			// that.getView().getModel("LangKwnTableMDL").setProperty("/LangAddIndex", oData.results.length);

			sap.ui.core.BusyIndicator.hide();
			LangKwnLocalMDL = that.getView().getModel("LangKwnLocalMDL");
			that.getView().getModel("LangKwnLocalMDL").setData(oData);

			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditable", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", true);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB1", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB2", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB3", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB4", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB5", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB6", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB7", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB8", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB9", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB10", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB11", false);
			that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB12", false);
		},

		_fGetLanguagesDropdownSetSuccess: function (oData) {
			oLanguageModel.setProperty("/LanguageList", oData.results);
		},

		_fGetForeignTSuccess: function (oData) {
			if (oData.results.length > 0) {
				that.getView().getModel("ForeignTTableMDL").setData(oData.results);
				that.getView().getModel("ForeignTTableMDL").updateBindings();
			}
			//Switch User
			if (oData.results.length == 0) {
				that.getView().getModel("ForeignTTableMDL").setData(oData.results);
				that.getView().getModel("ForeignTTableMDL").updateBindings();
			}
		},

		_fGetVisaSuccess: function (oData) {
			if (oData.results.length > 0) {
				that.getView().getModel("VisaTableMDL").setData(oData.results);
				that.getView().getModel("VisaTableMDL").updateBindings();
			}
			//Switch User
			if (oData.results.length == 0) {
				that.getView().getModel("VisaTableMDL").setData(oData.results);
				that.getView().getModel("VisaTableMDL").updateBindings();
			}
		},

		//Language Change
		onPressLang: function (oEvent) {
			var id1 = oEvent.getParameters().id;
			var array = id1.split('idLanguages'),
				idText = array[0],
				SeqNo = array[1];
			var SeqNo_Num = parseInt(SeqNo);
			var SeqNo_Num = SeqNo_Num - 1;
			var SeqNo_str = SeqNo_Num.toString();
			// var selLangCheck = "/Language" + SeqNo_str;
			var ValidateFlag = false;
			while (SeqNo_Num > 0) {
				if ((this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + SeqNo_str) == "")
					//	&& (this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak" + SeqNo_str) == false 
					//	&& this.getView().getModel("LangKwnLocalMDL").getProperty("/Read" + SeqNo_str) == false
					//	&& this.getView().getModel("LangKwnLocalMDL").getProperty("/Write" + SeqNo_str) == false))
					&& (this.getView().getModel("LangKwnLocalMDL").getProperty("/LangKwnEditableCB" + SeqNo_str) == false)) {

					ValidateFlag = true;
				}
				SeqNo_Num = SeqNo_Num - 1;
				var SeqNo_str1 = parseInt(SeqNo_str);
				SeqNo_str1 = SeqNo_str1 - 1;
				SeqNo_str = SeqNo_str1.toString();
			}

			if (ValidateFlag == true) {
				MessageToast.show("Please enter records in Sequence");
				this.getView().getModel("LangKwnLocalMDL").setProperty("/Language" + SeqNo, "");
				this.enableLangKwnCB();
			} else {
				this.enableLangKwnCB();
			}
		},

		onSetLangKwnJsonModel: function () {
			var LangKwnLocalMDL = new JSONModel({
				Language: "",
				Speak: false,
				Read: false,
				Write: false,
				BtnEditLangKwnVisible: false,
				BtnCancelLangKwnVisible: false,
				BtnAddLangKwnVisible: true,
				BtnDelLangKwnVisible: false
			});
			this.byId("idSpeak").setSelected(false);
			this.byId("idRead").setSelected(false);
			this.byId("idWrite").setSelected(false);
			this.getView().setModel(LangKwnLocalMDL, "LangKwnLocalMDL");
		},

		onSetForeignTJsonModel: function () {
			var ForeignTLocalMDL = new JSONModel({
				Land1: "",
				CountryText: "",
				Sdate: "",
				Edate: "",
				Text: "",
				AppName: "",
				BtnEditForeignTVisible: false,
				BtnCancelForeignTVisible: false,
				BtnAddForeignTVisible: true,
				BtnEdtDelForeignTVisible: false,
				DataEditable: true,
				FileUploadVisible: true
			});
			this.getView().setModel(ForeignTLocalMDL, "ForeignTLocalMDL");
		},

		onSetVisaJsonModel: function () {
			var VisaLocalMDL = new JSONModel({
				Land1: "",
				CountryDesc: "",
				ValidFrom: "",
				ValidTo: "",
				AppName: "",
				BtnEditVisaVisible: false,
				BtnCancelVisaVisible: false,
				BtnAddVisaVisible: true,
				BtnEdtDelVisaVisible: false,
				DataEditable: true,
				FileUploadVisible: true
			});
			this.getView().setModel(VisaLocalMDL, "VisaLocalMDL");
		},

		//Edit Button Language Known
		onPressLangKwnEdit: function () {
			//hide submit and cancel from footer 

			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", true);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", true);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnDelLangKwnVisible", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditable", true);
			this.enableLangKwnCB();
		},

		enableLangKwnCB: function () {
			for (var i = 1; i <= 12; i++) {
				var a = i.toString();
				if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + a)) {
					this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB" + a, true);
				} else {
					this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB" + a, false);
				}
			}
		},

		//Edit Button ForeignT
		onPressForeignTEdit: function () {
			this.getView().getModel("ForeignTLocalMDL").setProperty("/BtnEditForeignTVisible", false);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/BtnCancelForeignTVisible", true);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/BtnAddForeignTVisible", true);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/BtnEdtDelForeignTVisible", false);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/DataEditable", true);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/FileUploadVisible", true);
		},

		//Edit Button Visa
		onPressVisaEdit: function () {
			this.getView().getModel("VisaLocalMDL").setProperty("/BtnEditVisaVisible", false);
			this.getView().getModel("VisaLocalMDL").setProperty("/BtnCancelVisaVisible", true);
			this.getView().getModel("VisaLocalMDL").setProperty("/BtnAddVisaVisible", true);
			this.getView().getModel("VisaLocalMDL").setProperty("/BtnEdtDelVisaVisible", false);
			this.getView().getModel("VisaLocalMDL").setProperty("/DataEditable", true);
			this.getView().getModel("VisaLocalMDL").setProperty("/FileUploadVisible", true);
		},

		//Cancel Button Language Known
		onPressLangKwnCancel: function () {
			//show submit and cancel from footer 

			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", true);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnDelLangKwnVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEnabled", false);
			// var oTable = this.getView().byId("idTableLangKwn");
			// this.onSetLangKwnJsonModel();
			// oTable.removeSelections();

			//show submit and cancel from footer 
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", true);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnDelLangKwnVisible", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditable", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB1", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB2", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB3", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB4", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB5", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB6", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB7", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB8", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB9", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB10", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB11", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB12", false);

			var oBackEndModel = this.getOwnerComponent().getModel();
			// sap.ui.core.BusyIndicator.show();
			oBackEndModel.read("/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
				// filters: aFilters,
				success: (this._fGetLanguagesKnownSuccess),
				error: (this._fBackEndInvocationError)
			});
		},

		//Cancel Button ForeignT
		onPressForeignTCancel: function () {
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditForeignTVisible", true);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelForeignTVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddForeignTVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEdtDelForeignTVisible", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/DataEditable", false);
			// this.getView().getModel("LangKwnLocalMDL").setProperty("/FileUploadVisible", false);
			var oTable = this.getView().byId("idTableForeignT");
			this.onSetForeignTJsonModel();
			oTable.removeSelections();
		},

		//Cancel Button Visa
		onPressVisaCancel: function () {
			var oTable = this.getView().byId("idTableVisa");
			this.onSetVisaJsonModel();
			oTable.removeSelections();
		},

		//Add Button Language Known
		onPressAddLangKwn: function () {
			
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language") == "") {
				MessageBox.error("Please enter Language", {
					title: "Error"
				});
			} else if (this.byId("idSpeak").getSelected() == false && this.byId("idRead").getSelected() == false && this.byId("idWrite").getSelected() ==
				false) {
				MessageBox.error("Please select atleast one checkbox", {
					title: "Error"
				});
			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var sLanguage = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language");
				var sSpeak = this.byId("idSpeak").getSelected();
				var sRead = this.byId("idRead").getSelected();
				var sWrite = this.byId("idWrite").getSelected();
				var sIndex1 = this.getView().getModel("LangKwnTableMDL").getProperty("/LangAddIndex");
				var sIndex = sIndex1.toString();

				//restrict adding duplicate records
				for (var i = 0; i < this.getView().getModel("LangKwnLocalMDL").getData().length; i++) {
					var obj = this.getView().getModel("LangKwnLocalMDL").oData[i];
					if (sLanguage === obj.Language) {
						MessageBox.error("Language Known details with same information already exists. Please enter different information.", {
							title: "Error"
						});
						return;
					}
				}

				//add payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					"Language": sLanguage,
					"Speak": sSpeak,
					"Read": sRead,
					"Write": sWrite,
					"Index": sIndex,
					"OtherPernr": sOthersPerrn
				});
				sap.ui.core.BusyIndicator.show();
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.create(
					"/LanguagesKnownSet", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fcreateLangKwnSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});
			}
		},

		_fcreateLangKwnSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "201") {

					var sLanguage = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language");
					var sSpeak = this.byId("idSpeak").getSelected();
					var sRead = this.byId("idRead").getSelected();
					var sWrite = this.byId("idWrite").getSelected();

					//pushing details to fronend table
					var dataAcadQ = this.getView().getModel("LangKwnTableMDL").getData();
					dataAcadQ.push({
						"Language": sLanguage,
						"Speak": sSpeak,
						"Read": sRead,
						"Write": sWrite
					});
					that.getView().getModel("LangKwnTableMDL").setData(dataAcadQ);
					MessageToast.show("Language Known details request submitted successfully");
					that.onSetLangKwnJsonModel();
				} else {
					var sMsg = "Language Known details not Added";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
			}
		},

		//validate Lang Known form on final submission
		onLangaugeKnownValidate: function () {
			var ValidateFlag = false;
			for (var i = 1; i <= 12; i++) {
				if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + i)) {
					if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak" + i) == false && this.getView().getModel("LangKwnLocalMDL").getProperty(
						"/Read" + i) == false && this.getView().getModel("LangKwnLocalMDL").getProperty("/Write" + i) == false) {
						ValidateFlag = true;
						var sLang = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + i);
						MessageToast.show("Please select at least one check box for Language - " + sLang);
					}
				}
			}
			this.getView().getModel("LangKwnLocalMDL").setProperty("/ValidateFlag", ValidateFlag);
		},
		onValidateMultiLangSel: function () {
			var ValidateFlag = false;
			for (var i = 1; i <= 12; i++) {
				var langCount = 0;
				// var sLang = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + i);
				for (var j = 1; j <= 12; j++) {
					if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + i) &&
						this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + j)) {
						if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + i) ==
							this.getView().getModel("LangKwnLocalMDL").getProperty("/Language" + j)) {
							langCount = langCount + 1;
						}
					}
				}

				if (langCount > 1) {
					MessageToast.show("Same Language selection not allowed multiple times");
					ValidateFlag = true;
				}

			}
			this.getView().getModel("LangKwnLocalMDL").setProperty("/ValidateFlag", ValidateFlag);
		},
		onPressSubmitLangKwn: function (oEvent) {
			var sStatus,
				// sPernr = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Pernr"),
				fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId(),
				sPernr = fnGetuser.substring(2, 7),
				// sPernr = "30125",
				sLanguage1 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language1"),
				sSpeak1 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak1"),
				sRead1 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read1"),
				sWrite1 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write1"),
				sLanguage2 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language2"),
				sSpeak2 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak2"),
				sRead2 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read2"),
				sWrite2 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write2"),
				sLanguage3 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language3"),
				sSpeak3 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak3"),
				sRead3 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read3"),
				sWrite3 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write3"),
				sLanguage4 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language4"),
				sSpeak4 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak4"),
				sRead4 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read4"),
				sWrite4 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write4"),
				sLanguage5 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language5"),
				sSpeak5 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak5"),
				sRead5 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read5"),
				sWrite5 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write5"),
				sLanguage6 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language6"),
				sSpeak6 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak6"),
				sRead6 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read6"),
				sWrite6 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write6"),
				sLanguage7 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language7"),
				sSpeak7 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak7"),
				sRead7 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read7"),
				sWrite7 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write7"),
				sLanguage8 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language8"),
				sSpeak8 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak8"),
				sRead8 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read8"),
				sWrite8 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write8"),
				sLanguage9 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language9"),
				sSpeak9 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak9"),
				sRead9 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read9"),
				sWrite9 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write9"),
				sLanguage10 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language10"),
				sSpeak10 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak10"),
				sRead10 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read10"),
				sWrite10 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write10"),
				sLanguage11 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language11"),
				sSpeak11 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak11"),
				sRead11 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read11"),
				sWrite11 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write11"),
				sLanguage12 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language12"),
				sSpeak12 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak12"),
				sRead12 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Read12"),
				sWrite12 = this.getView().getModel("LangKwnLocalMDL").getProperty("/Write12");

			// if (sOthersPerrn !== "") {
			// 	sPernr = sOthersPerrn;
			// }

			// validate Language Known form
			this.onValidateMultiLangSel();
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/ValidateFlag")) {
				return;
			}

			// validate Language Known form
			this.onLangaugeKnownValidate();
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/ValidateFlag")) {
				return;
			}

			//Payload for Submit
			var oTemp_JSON = new JSONModel({
				"Pernr": sPernr,
				"Language1": sLanguage1,
				"Speak1": sSpeak1,
				"Read1": sRead1,
				"Write1": sWrite1,
				"Language2": sLanguage2,
				"Speak2": sSpeak2,
				"Read2": sRead2,
				"Write2": sWrite2,
				"Language3": sLanguage3,
				"Speak3": sSpeak3,
				"Read3": sRead3,
				"Write3": sWrite3,
				"Language4": sLanguage4,
				"Speak4": sSpeak4,
				"Read4": sRead4,
				"Write4": sWrite4,
				"Language5": sLanguage5,
				"Speak5": sSpeak5,
				"Read5": sRead5,
				"Write5": sWrite5,
				"Language6": sLanguage6,
				"Speak6": sSpeak6,
				"Read6": sRead6,
				"Write6": sWrite6,
				"Language7": sLanguage7,
				"Speak7": sSpeak7,
				"Read7": sRead7,
				"Write7": sWrite7,
				"Language8": sLanguage8,
				"Speak8": sSpeak8,
				"Read8": sRead8,
				"Write8": sWrite8,
				"Language9": sLanguage9,
				"Speak9": sSpeak9,
				"Read9": sRead9,
				"Write9": sWrite9,
				"Language10": sLanguage10,
				"Speak10": sSpeak10,
				"Read10": sRead10,
				"Write10": sWrite10,
				"Language11": sLanguage11,
				"Speak11": sSpeak11,
				"Read11": sRead11,
				"Write11": sWrite11,
				"Language12": sLanguage12,
				"Speak12": sSpeak12,
				"Read12": sRead12,
				"Write12": sWrite12
			});

			sap.ui.core.BusyIndicator.show();
			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.update(
				"/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
				success: jQuery.proxy(this._fupdateLangKnownSuccess, this),
				error: jQuery.proxy(this._fBackEndInvocationError, this)
			});
		},
		_fupdateLangKnownSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode == "204") {
					sap.m.MessageToast.show("Request Submitted");
					//button invisible code
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditable", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", true);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB1", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB2", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB3", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB4", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB5", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB6", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB7", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB8", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB9", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB10", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB11", false);
					that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB12", false);
				} else {
					sap.m.MessageBox.error("Language Details not submitted due to some errors.", {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditable", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnEditLangKwnVisible", true);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB1", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB2", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB3", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB4", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB5", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB6", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB7", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB8", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB9", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB10", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB11", false);
				that.getView().getModel("LangKwnLocalMDL").setProperty("/LangKwnEditableCB12", false);
			}
		},
		//Add Button ForeignT
		onPressAddForeignT: function () {
			var Country = this.getView().byId("idCountryForeignTP").getValue();
			this.getView().getModel("VisaLocalMDL").setProperty("/Land1", Country);
			if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1") == "") {
				MessageBox.error("Please select Country", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate") == "" || this.getView().getModel("ForeignTLocalMDL").getProperty(
				"/StartDateForeignTVs") == "Error") {
				MessageBox.error("Please enter correct Start Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate") == "" || this.getView().getModel("ForeignTLocalMDL").getProperty(
				"/EndDateForeignTVs") == "Error") {
				MessageBox.error("Please enter correct End Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/AppName") == "" || uploadSuccessForeignT == false) {
				MessageBox.error("Please upload Attachment", {
					title: "Error"
				});
			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var sCountry = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1");
				var sText = this.getView().getModel("ForeignTLocalMDL").getProperty("/Text");
				var sSdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
				var sEdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
				var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
					pattern: "dd.MM.yyyy",
				});
				var sSdate = oFormatDate.format(sSdate1);
				var sEdate = oFormatDate.format(sEdate1);

				//restrict adding duplicate records
				for (var i = 0; i < this.getView().getModel("ForeignTTableMDL").getData().length; i++) {
					var obj = this.getView().getModel("ForeignTTableMDL").oData[i];
					if (sCountry === obj.Land1 && sSdate1 === obj.Sdate && sEdate1 === obj.Edate) {
						MessageBox.error("Foreign Travel details with same information already exists. Please enter different information.", {
							title: "Error"
						});
						return;
					}
				}

				//add payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					// "OthersPernr": sOthersPerrn,
					"Land1": sCountry,
					"Sdate": sSdate,
					"Edate": sEdate,
					"Text": sText
				});
				sap.ui.core.BusyIndicator.show();
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.update(
					// "/ForeignTourSet", oTemp_JSON.getData(), {
					"/ForeignTourSet(Pernr='" + sPernr + "',Land1='" + sCountry + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fcreateForeignTSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});
			}
		},
		_fcreateForeignTSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "204") {
					var sCountry = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1");
					var sCountryText = this.getView().getModel("ForeignTLocalMDL").getProperty("/CountryText");
					var sText = this.getView().getModel("ForeignTLocalMDL").getProperty("/Text");
					var sSdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
					var sEdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
					var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
						pattern: "dd.MM.yyyy",
					});
					var sSdate = oFormatDate.format(sSdate1);
					var sEdate = oFormatDate.format(sEdate1);

					// //pushing details to fronend table
					// var dataForeignT = this.getView().getModel("ForeignTTableMDL").getData();
					// dataForeignT.push({
					// 	"CountryText": sCountryText,
					// 	"Sdate": sSdate1,
					// 	"Edate": sEdate1,
					// 	"Text": sText
					// });
					// that.getView().getModel("ForeignTTableMDL").setData(dataForeignT);
					MessageToast.show("Foreign details request submitted successfully");
					that.onSetForeignTJsonModel();
				} else {
					var sMsg = "Foreign details not Added";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
				that.onSetForeignTJsonModel();
			}

		},

		//Add button Visa
		onPressAddVisa: function () {
			// var Country = this.getView().byId("idCountryVisaP").getValue();
			// this.getView().getModel("VisaLocalMDL").setProperty("/Land1", Country);
			var Country = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
			if (this.getView().getModel("VisaLocalMDL").getProperty("/Land1") == "") {
				MessageBox.error("Please select country", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom") == "" || this.getView().getModel("VisaLocalMDL").getProperty(
				"/ValidFromVisaVs") == "Error") {
				MessageBox.error("Please enter correct Valid From Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo") == "" || this.getView().getModel("VisaLocalMDL").getProperty(
				"/ValidToVisaVs") == "Error") {
				MessageBox.error("Please enter correct Valid To Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/AppName") == "" || uploadSuccessVisa == false) {
				MessageBox.error("Please upload Attachment", {
					title: "Error"
				});

			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var sLand1 = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
				var sValidFrom1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
				var sValidTo1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
				var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
					pattern: "dd.MM.yyyy",
				});
				var sValidFrom = oFormatDate.format(sValidFrom1);
				var sValidTo = oFormatDate.format(sValidTo1);

				//restrict adding duplicate records
				for (var i = 0; i < this.getView().getModel("VisaTableMDL").getData().length; i++) {
					var obj = this.getView().getModel("VisaTableMDL").oData[i];
					if (sLand1 === obj.Land1 && sValidFrom === obj.ValidFrom && sValidTo === obj.ValidTo) {
						MessageBox.error("Visa details with same information already exists. Please enter different information.", {
							title: "Error"
						});
						return;
					}
				}

				//add payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					// "OthersPernr": sOthersPerrn,
					"Land1": sLand1,
					"ValidFrom": sValidFrom,
					"ValidTo": sValidTo
				});
				sap.ui.core.BusyIndicator.show();
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.update(
					// "/VisaInfoSet", oTemp_JSON.getData(), {
					"/VisaInfoSet(Pernr='" + sPernr + "',Land1='" + sLand1 + "',Other_Pernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fcreateVisaSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});
			}
		},
		_fcreateVisaSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "204") {
					var sLand1 = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
					var sCountryDesc = this.getView().getModel("VisaLocalMDL").getProperty("/CountryDesc");
					var sValidFrom1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
					var sValidTo1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
					var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
						pattern: "dd.MM.yyyy",
					});
					var sValidFrom = oFormatDate.format(sValidFrom1);
					var sValidTo = oFormatDate.format(sValidTo1);

					// //pushing details to fronend table
					// var dataVisa = this.getView().getModel("VisaTableMDL").getData();
					// dataVisa.push({
					// 	"CountryDesc": sCountryDesc,
					// 	"ValidFrom": sValidFrom,
					// 	"ValidTo": sValidTo
					// });
					// that.getView().getModel("VisaTableMDL").setData(dataVisa);
					MessageToast.show("Visa details request submitted successfully.");
					that.onSetVisaJsonModel();
				} else {
					var sMsg = "Details not Added";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
				that.onSetVisaJsonModel();
			}
		},

		//selection of items from AcadQ table
		onSelectionLangKwnChange: function (oEvent) {
			var aRowBinding = this.getView().byId("idTableLangKwn");
			this.getView().getModel("LangKwnLocalMDL").setProperty("/Language", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"LangKwnTableMDL").getObject().Language);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/Speak", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"LangKwnTableMDL").getObject().Speak);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/Read", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"LangKwnTableMDL").getObject().Read);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/Write", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"LangKwnTableMDL").getObject().Write);

			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Speak") == true) {
				this.byId("idSpeak").setSelected(true);
			} else {
				this.byId("idSpeak").setSelected(false);
			}
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Read") == true) {
				this.byId("idRead").setSelected(true);
			} else {
				this.byId("idRead").setSelected(false);
			}
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Write") == true) {
				this.byId("idWrite").setSelected(true);
			} else {
				this.byId("idWrite").setSelected(false);
			}

			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnAddLangKwnVisible", false);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnDelLangKwnVisible", true);
			this.getView().getModel("LangKwnLocalMDL").setProperty("/BtnCancelLangKwnVisible", true);
		},

		//selection of items from ForeignT table
		onSelectionForeignTChange: function (oEvent) {
			var aRowBinding = this.getView().byId("idTableForeignT");
			this.getView().getModel("ForeignTLocalMDL").setProperty("/Land1", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"ForeignTTableMDL").getObject().Land1);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/CountryText", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"ForeignTTableMDL").getObject().CountryText);
			//old Land key value - sending backend for create/update case
			this.getView().getModel("ForeignTLocalMDL").setProperty("/Land1oldValue", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"ForeignTTableMDL").getObject().Land1);
			// this.getView().getModel("ForeignTLocalMDL").setProperty("/Sdate", oEvent.getParameters("selectedItem").listItem.getBindingContext("ForeignTTableMDL").getObject().Sdate);
			// this.getView().getModel("ForeignTLocalMDL").setProperty("/Edate", oEvent.getParameters("selectedItem").listItem.getBindingContext("ForeignTTableMDL").getObject().Edate);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/Text", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"ForeignTTableMDL").getObject().Text);

			var sSdate = oEvent.getParameters("selectedItem").listItem.getBindingContext("ForeignTTableMDL").getObject().Sdate;
			var sSdate_str = sSdate.split(".");
			var sSdate_date = sSdate_str[0];
			var sSdate_mm = sSdate_str[1];
			var sSdate_yyyy = sSdate_str[2];
			var sSdateDate = sSdate_yyyy + "-" + sSdate_mm + "-" + sSdate_date + "T00:00:00";
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var jsDateObject = oFormatDate.parse(sSdateDate);
			// var dayMonthYear = oFormatDate.format(jsDateObject);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/Sdate", jsDateObject);

			var sEdate = oEvent.getParameters("selectedItem").listItem.getBindingContext("ForeignTTableMDL").getObject().Edate;
			var sEdate_str = sEdate.split(".");
			var sEdate_date = sEdate_str[0];
			var sEdate_mm = sEdate_str[1];
			var sEdate_yyyy = sEdate_str[2];
			var sEdateDate = sEdate_yyyy + "-" + sEdate_mm + "-" + sEdate_date + "T00:00:00";
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var jsDateObject1 = oFormatDate.parse(sEdateDate);
			// var dayMonthYear = oFormatDate.format(jsDateObject);
			this.getView().getModel("ForeignTLocalMDL").setProperty("/Edate", jsDateObject1);

			this.getView().byId("idBtnAddForeignT").setVisible(false);
			this.getView().byId("idBtnUpdateForeignT").setVisible(true);
			this.getView().byId("idBtnDeleteForeignT").setVisible(true);
			this.getView().byId("idBtnCancelForeignT").setVisible(true);
		},

		//Selection of items from Visa Table
		onSelectionVisaChange: function (oEvent) {
			var aRowBinding = this.getView().byId("idTableVisa");

			this.getView().getModel("VisaLocalMDL").setProperty("/Land1", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"VisaTableMDL").getObject().Land1);
			this.getView().getModel("VisaLocalMDL").setProperty("/CountryDesc", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"VisaTableMDL").getObject().CountryDesc);
			//Land1 old value - sending backend for update/create scenario
			this.getView().getModel("VisaLocalMDL").setProperty("/Land1oldValue", oEvent.getParameters("selectedItem").listItem.getBindingContext(
				"VisaTableMDL").getObject().Land1);

			var sValidFrom = oEvent.getParameters("selectedItem").listItem.getBindingContext("VisaTableMDL").getObject().ValidFrom;
			var sValidFrom_str = sValidFrom.split(".");
			var sValidFrom_date = sValidFrom_str[0];
			var sValidFrom_mm = sValidFrom_str[1];
			var sValidFrom_yyyy = sValidFrom_str[2];
			var sValidFromDate = sValidFrom_yyyy + "-" + sValidFrom_mm + "-" + sValidFrom_date + "T00:00:00";
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var jsDateObject = oFormatDate.parse(sValidFromDate);
			// var dayMonthYear = oFormatDate.format(jsDateObject);
			this.getView().getModel("VisaLocalMDL").setProperty("/ValidFrom", jsDateObject);

			var sValidTo = oEvent.getParameters("selectedItem").listItem.getBindingContext("VisaTableMDL").getObject().ValidTo;
			var sValidTo_str = sValidTo.split(".");
			var sValidTo_date = sValidTo_str[0];
			var sValidTo_mm = sValidTo_str[1];
			var sValidTo_yyyy = sValidTo_str[2];
			var sValidToDate = sValidTo_yyyy + "-" + sValidTo_mm + "-" + sValidTo_date + "T00:00:00";
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var jsDateObject1 = oFormatDate.parse(sValidToDate);
			// var dayMonthYear = oFormatDate.format(jsDateObject);
			this.getView().getModel("VisaLocalMDL").setProperty("/ValidTo", jsDateObject1);

			this.getView().byId("idBtnAddVisa").setVisible(false);
			this.getView().byId("idBtnUpdateVisa").setVisible(true);
			this.getView().byId("idBtnDeleteVisa").setVisible(true);
			this.getView().byId("idBtnCancelVisa").setVisible(true);
		},

		//Update Language Change
		onPressUpdateLangKwn: function () {
			if (this.getView().getModel("LangKwnLocalMDL").getProperty("/Language") == "") {
				MessageBox.error("Please enter Language", {
					title: "Error"
				});
			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var sLanguage = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language");
				var sSpeak = this.byId("idSpeak").getSelected();
				var sRead = this.byId("idRead").getSelected();
				var sWrite = this.byId("idWrite").getSelected();
				var oTable = this.getView().byId("idTableLangKwn");
				var aContexts = oTable.getSelectedContexts();
				var sIndex1 = aContexts[0].sPath;
				// var sIndex1 = this.getView().getModel("LangKwnTableMDL").getProperty("/LangAddIndex");
				var sIndex = sIndex1.substring(1);
				var sIndex_num = parseInt(sIndex);
				sIndex_num++;
				var sIndexStr = sIndex_num.toString();

				//update payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					"Language": sLanguage,
					"Speak": sSpeak,
					"Read": sRead,
					"Write": sWrite,
					"Index": sIndexStr

				});
				sap.ui.core.BusyIndicator.show();
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.update(
					"/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fupdateLangKwnSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});
			}
		},

		_fupdateLangKwnSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "204") {
					var sLanguage = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language");
					var sSpeak = this.byId("idSpeak").getSelected();
					var sRead = this.byId("idRead").getSelected();
					var sWrite = this.byId("idWrite").getSelected();

					//updating details to fronend table
					var oTable = this.getView().byId("idTableLangKwn");
					var aContexts = oTable.getSelectedContexts();
					var index = aContexts[0].sPath;
					this.getView().getModel("LangKwnTableMDL").setProperty(index + "/Language", sLanguage);
					this.getView().getModel("LangKwnTableMDL").setProperty(index + "/Speak", sSpeak);
					this.getView().getModel("LangKwnTableMDL").setProperty(index + "/Read", sRead);
					this.getView().getModel("LangKwnTableMDL").setProperty(index + "/Write", sWrite);

					MessageToast.show("Language Known details request submitted successfully");
					that.onSetLangKwnJsonModel();
					oTable.removeSelections();

				} else {
					var sMsg = "Error occured at backend: unable to update";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
			}
		},

		//Update button ForeignT
		onPressUpdateForeignT: function () {
			if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1") == "") {
				MessageBox.error("Please select Country", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate") == "" || this.getView().getModel("ForeignTLocalMDL").getProperty(
				"/StartDateForeignTVs") == "Error") {
				MessageBox.error("Please enter correct Start Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate") == "" || this.getView().getModel("ForeignTLocalMDL").getProperty(
				"/EndDateForeignTVs") == "Error") {
				MessageBox.error("Please enter correct End Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("ForeignTLocalMDL").getProperty("/AppName") == "" || uploadSuccessForeignT == false) {
				MessageBox.error("Please upload Attachment", {
					title: "Error"
				});
			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var oTable = this.getView().byId("idTableForeignT");
				var aContexts = oTable.getSelectedContexts();
				var index = aContexts[0].sPath;
				var sCountry = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1");
				var sLand1oldValue = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1oldValue");
				var sText = this.getView().getModel("ForeignTLocalMDL").getProperty("/Text");
				var sSdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
				var sEdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
				var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
					pattern: "dd.MM.yyyy",
				});
				var sSdate = oFormatDate.format(sSdate1);
				var sEdate = oFormatDate.format(sEdate1);

				//update payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					// "OthersPernr": sOthersPerrn,
					"Land1": sCountry,
					"OldCountry": sLand1oldValue,
					"Sdate": sSdate,
					"Edate": sEdate,
					"Text": sText
				});

				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.update(
					"/ForeignTourSet(Pernr='" + sPernr + "',Land1='" + sCountry + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fupdateForeignTSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});

			}
		},
		_fupdateForeignTSuccess: function (oData, response) {
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "204") {
					var sCountry = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1");
					var sCountryText = this.getView().getModel("ForeignTLocalMDL").getProperty("/CountryText");
					var sText = this.getView().getModel("ForeignTLocalMDL").getProperty("/Text");
					var sSdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
					var sEdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
					var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
						pattern: "dd.MM.yyyy",
					});
					var sSdate = oFormatDate.format(sSdate1);
					var sEdate = oFormatDate.format(sEdate1);

					// //updating details to fronend table
					// var oTable = this.getView().byId("idTableForeignT");
					// var aContexts = oTable.getSelectedContexts();
					// var index = aContexts[0].sPath;
					// this.getView().getModel("ForeignTTableMDL").setProperty(index + "/Land1", sCountry);
					// this.getView().getModel("ForeignTTableMDL").setProperty(index + "/CountryText", sCountryText);
					// this.getView().getModel("ForeignTTableMDL").setProperty(index + "/Text", sText);
					// this.getView().getModel("ForeignTTableMDL").setProperty(index + "/Sdate", sSdate);
					// this.getView().getModel("ForeignTTableMDL").setProperty(index + "/Edate", sEdate);

					MessageToast.show("Foreign Tour details request submitted successfully");
					that.onSetForeignTJsonModel();
					// oTable.removeSelections();
				} else {
					var sMsg = "Error occured at backend: unable to update";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);

			}
		},

		//Update Visa
		onPressUpdateVisa: function () {
			if (this.getView().getModel("VisaLocalMDL").getProperty("/Land1") == "") {
				MessageBox.error("Please select Country", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom") == "" || this.getView().getModel("VisaLocalMDL").getProperty(
				"/ValidFromVisaVs") == "Error") {
				MessageBox.error("Please enter correct Valid From Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo") == "" || this.getView().getModel("VisaLocalMDL").getProperty(
				"/ValidToVisaVs") == "Error") {
				MessageBox.error("Please enter correct Valid To Date", {
					title: "Error"
				});
			} else if (this.getView().getModel("VisaLocalMDL").getProperty("/AppName") == "" || uploadSuccessVisa == false) {
				MessageBox.error("Please upload Attachment", {
					title: "Error"
				});
			} else {
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				var oTable = this.getView().byId("idTableVisa");
				var aContexts = oTable.getSelectedContexts();
				var index = aContexts[0].sPath;
				var sCountry = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
				var sLand1oldKey = this.getView().getModel("VisaLocalMDL").getProperty("/Land1oldValue");
				var sValidFrom1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
				var sVaildTo1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
				var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
					pattern: "dd.MM.yyyy",
				});
				var sValidFrom = oFormatDate.format(sValidFrom1);
				var sValidTo = oFormatDate.format(sVaildTo1);

				//update payload
				var oTemp_JSON = new JSONModel({
					"Pernr": sPernr,
					// "OthersPernr": sOthersPerrn,
					"Land1": sCountry,
					"OldCountry": sLand1oldKey,
					"ValidFrom": sValidFrom,
					"ValidTo": sValidTo
				});
				sap.ui.core.BusyIndicator.show();
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.update(
					"/VisaInfoSet(Pernr='" + sPernr + "',Land1='" + sCountry + "',Other_Pernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
					success: jQuery.proxy(this._fupdateVisaSuccess, this),
					error: jQuery.proxy(this._fBackEndInvocationError, this)
				});
			}
		},
		_fupdateVisaSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {
				if (response.statusCode === "204") {
					var sCountry = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
					var sCountryDesc = this.getView().getModel("VisaLocalMDL").getProperty("/CountryDesc");
					var sValidFrom1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
					var sValidTo1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
					var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
						pattern: "dd.MM.yyyy",
					});
					var sValidFrom = oFormatDate.format(sValidFrom1);
					var sValidTo = oFormatDate.format(sValidTo1);

					//updating details to fronend table
					// var oTable = this.getView().byId("idTableVisa");
					// var aContexts = oTable.getSelectedContexts();
					// var index = aContexts[0].sPath;
					// this.getView().getModel("VisaTableMDL").setProperty(index + "/Land1", sCountry);
					// this.getView().getModel("VisaTableMDL").setProperty(index + "/CountryDesc", sCountryDesc);
					// this.getView().getModel("VisaTableMDL").setProperty(index + "/ValidFrom", sValidFrom);
					// this.getView().getModel("VisaTableMDL").setProperty(index + "/ValidTo", sValidTo);

					MessageToast.show("Visa details request submitted successfully");
					that.onSetVisaJsonModel();
					// oTable.removeSelections();
				} else {
					var sMsg = "Error occured at backend: unable to update";
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
			}
		},

		//Delete Language Known
		onPressDeleteLangKwn: function () {
			var sLanguage = this.getView().getModel("LangKwnLocalMDL").getProperty("/Language");
			var sSpeak = this.byId("idSpeak").getSelected();
			var sRead = this.byId("idRead").getSelected();
			var sWrite = this.byId("idWrite").getSelected();

			var oTable = this.getView().byId("idTableLangKwn");
			var oModel = oTable.getModel("LangKwnTableMDL");
			var aContexts = oTable.getSelectedContexts();
			var index1 = aContexts[0].sPath;
			var index = index1.substring(1, 2);
			var delIndex = index + 1;

			//delete payload
			var oTemp_JSON = new JSONModel({
				"Pernr": sPernr,
				// "OthersPernr": sOthersPerrn,
				"Language": sLanguage,
				"Speak": sSpeak,
				"Read": sRead,
				"Write": sWrite,
				"Index": delIndex
			});

			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.remove(
				"/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
				success: jQuery.proxy(this._fdeleteLangKwnSuccess, this),
				error: jQuery.proxy(this._fBackEndInvocationError, this)
			});
		},
		_fdeleteLangKwnSuccess: function (oData, response) {
			if (response.statusCode == "204") {
				var oTable = this.getView().byId("idTableLangKwn");
				var oModel = oTable.getModel("LangKwnTableMDL");
				// var aRows = oModel.getData().data;
				var aContexts = oTable.getSelectedContexts();
				var index1 = aContexts[0].sPath;
				var index = index1.substring(1, 2);
				var dataArray = this.getView().getModel("LangKwnTableMDL").getData();
				// var dataArray = this.getView().getModel("InfoDetailTableMDL").oData[index];
				dataArray.splice(index, 1);
				// var dataObj = {
				// 	results: dataArray
				// };
				var dataArray1 = this.getView().getModel("LangKwnTableMDL").getData();
				this.getView().getModel("LangKwnTableMDL").setData(dataArray1);
				MessageToast.show("Language Known Details deleted successfully");
				that.onSetLangKwnJsonModel();
				oTable.removeSelections();
			} else {
				var sMsg = "Error occured at backend: unable to delete";
				sap.m.MessageBox.error(sMsg, {
					title: "Error"
				});
			}
		},

		//Delete button ForeignT
		onPressDeleteForeignT: function () {
			var sCountry = this.getView().getModel("ForeignTLocalMDL").getProperty("/Land1");
			var sText = this.getView().getModel("ForeignTLocalMDL").getProperty("/Text");
			var sSdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
			var sEdate1 = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var sSdate = oFormatDate.format(sSdate1);
			var sEdate = oFormatDate.format(sEdate1);

			//delete payload
			var oTemp_JSON = new JSONModel({
				"Pernr": sPernr,
				// "OthersPernr": sOthersPerrn,
				"Land1": sCountry,
				"Sdate": sSdate,
				"Edate": sEdate,
				"Text": sText
			});

			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.remove(
				// "/ForeignTourSet(Pernr='" + sPernr + "',Sdate='" + sSdate + "',Edate='" + sEdate + "')", {
				"/ForeignTourSet(Pernr='" + sPernr + "',Land1='" + sCountry + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
				success: jQuery.proxy(this._fdeleteForeignTSuccess, this),
				error: jQuery.proxy(this._fBackEndInvocationError, this)
			});
		},
		_fdeleteForeignTSuccess: function (oData, response) {
			if (response.statusCode == "204") {
				var oTable = this.getView().byId("idTableForeignT");
				var oModel = oTable.getModel("ForeignTTableMDL");
				// var aRows = oModel.getData().data;
				var aContexts = oTable.getSelectedContexts();
				var index1 = aContexts[0].sPath;
				var index = index1.substring(1, 2);
				var dataArray = this.getView().getModel("ForeignTTableMDL").getData();
				// var dataArray = this.getView().getModel("InfoDetailTableMDL").oData[index];
				dataArray.splice(index, 1);
				// var dataObj = {
				// 	results: dataArray
				// };
				var dataArray1 = this.getView().getModel("ForeignTTableMDL").getData();
				this.getView().getModel("ForeignTTableMDL").setData(dataArray1);
				MessageToast.show("Foreign Details deleted successfully");
				that.onSetForeignTJsonModel();
				oTable.removeSelections();
			} else {
				var sMsg = "Error occured at backend: unable to delete";
				sap.m.MessageBox.error(sMsg, {
					title: "Error"
				});
			}
		},

		//Delete Visa
		onPressDeleteVisa: function () {
			var sCountry = this.getView().getModel("VisaLocalMDL").getProperty("/Land1");
			var sValidFrom1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
			var sValidTo1 = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
			var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd.MM.yyyy",
			});
			var sValidFrom = oFormatDate.format(sValidFrom1);
			var sValidTo = oFormatDate.format(sValidTo1);

			//delete payload
			var oTemp_JSON = new JSONModel({
				"Pernr": sPernr,
				// "OthersPernr": sOthersPerrn,
				"Land1": sCountry,
				"ValidFrom": sValidFrom,
				"ValidTo": sValidTo
			});

			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.remove(
				// "/VisaInfoSet(Pernr='" + sPernr + "',ValidFrom='" + sValidFrom + "',ValidTo='" + sValidTo + "')", {
				"/VisaInfoSet(Pernr='" + sPernr + "',Land1='" + sCountry + "',Other_Pernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
				success: jQuery.proxy(this._fdeleteVisaSuccess, this),
				error: jQuery.proxy(this._fBackEndInvocationError, this)
			});
		},
		_fdeleteVisaSuccess: function (oData, response) {
			if (response.statusCode == "204") {
				var oTable = this.getView().byId("idTableVisa");
				var oModel = oTable.getModel("VisaTableMDL");
				// var aRows = oModel.getData().data;
				var aContexts = oTable.getSelectedContexts();
				var index1 = aContexts[0].sPath;
				var index = index1.substring(1, 2);
				var dataArray = this.getView().getModel("VisaTableMDL").getData();
				// var dataArray = this.getView().getModel("InfoDetailTableMDL").oData[index];
				dataArray.splice(index, 1);
				// var dataObj = {
				// 	results: dataArray
				// };
				var dataArray1 = this.getView().getModel("VisaTableMDL").getData();
				this.getView().getModel("VisaTableMDL").setData(dataArray1);
				MessageToast.show("Visa Details deleted successfully");
				that.onSetVisaJsonModel();
				oTable.removeSelections();
			} else {
				var sMsg = "Error occured at backend: unable to delete";
				sap.m.MessageBox.error(sMsg, {
					title: "Error"
				});
			}
		},

		//value help Country ForeignT
		handleCountryForeignT: function (oEvent) {
			this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
			this.aKeys = ["Land1"];
			this.aDescr = ["Landx50"];
			var oValueHelpDialog = new ValueHelpDialog({
				basicSearchText: "",
				title: "Select Country",
				supportMultiselect: false,
				supportRanges: false,
				supportRangesOnly: false,
				key: this.aKeys[0],
				descriptionKey: this.aDescr[0],
				stretch: sap.ui.Device.system.phone,
				ok: function (oControlEvent) {
					that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
					that.getView().getModel("ForeignTLocalMDL").setProperty("/Land1", oControlEvent.getParameters("tokens").tokens[0].getProperty(
						"key"));
					that.getView().getModel("ForeignTLocalMDL").setProperty("/CountryText", oControlEvent.getParameters("tokens").tokens[0].getProperty(
						"text"));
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
				cols: [
					// 	{
					// 	label: "Country Key",
					// 	template: "Land1"
					// }, 
					{

						label: "Country Description",
						template: "Landx50"
					}
				]
			});
			oValueHelpDialog.getTable().setModel(oColModel, "columns");
			// oValueHelpDialog.getTable().setModel(this.getModel());
			oValueHelpDialog.getTable().setModel(this.getOwnerComponent().getModel());
			if (oValueHelpDialog.getTable().bindRows) {
				oValueHelpDialog.getTable().bindRows("/CountryDescSet", null, null);
			}
			// var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
			// 	advancedMode: true,
			// 	filterBarExpanded: false,
			// 	showGoOnFB: false,
			// 	searchEnabled: true,
			// 	showFilterConfiguration: false,
			// 	useToolbar: true
			// });
			// if (oFilterBar.setBasicSearch) {
			// 	oFilterBar.setBasicSearch(new sap.m.SearchField({
			// 		showSearchButton: true,
			// 		placeholder: "Enter Country",
			// 		liveChange: function(event) {
			// 			var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
			// 			var oFilter1 = new sap.ui.model.Filter("Land1", "Contains", (event.getSource().getValue()));
			// 			var oFilter2 = new sap.ui.model.Filter("Landx50", "Contains", (event.getSource().getValue()));
			// 			var oFilterArray = new Filter([oFilter1, oFilter2], false);
			// 			bindingInfo.filter([oFilterArray]);
			// 			// bindingInfo.filter([oFilter1, oFilter2]);
			// 		},
			// 		search: function(event) {
			// 			var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
			// 			var oFilter1 = new sap.ui.model.Filter("Land1", "Contains", (event.getSource().getValue()));
			// 			var oFilter2 = new sap.ui.model.Filter("Landx50", "Contains", (event.getSource().getValue()));
			// 			var oFilterArray = new Filter([oFilter1, oFilter2], false);
			// 			bindingInfo.filter([oFilterArray]);
			// 		}
			// 	}));
			// }
			// oValueHelpDialog.setFilterBar(oFilterBar);
			oValueHelpDialog.open();
			oValueHelpDialog.update();
		},

		handleCountryForeignTP: function (oData) {
			var oBackEndModel = that.getOwnerComponent().getModel();
			oBackEndModel.read("/CountryDescSet()", {
				success: function (oData, response) {
					sap.ui.core.BusyIndicator.hide();
					CountryModelPhone.setData(oData.results);
					that.getLang();
				},
				error: (that._fBackEndInvocationError)
			});
		},

		getLang: function () {
			if (!that.valueHelpLang) {
				that.valueHelpLang = new sap.m.SelectDialog({
					title: 'Select Country',
					contentHeight: '50%',
					contentWidth: '50%',
					search: function (oEvent) {
						var sValue = oEvent.getParameter("value");
						if (/\d/.test(sValue)) {
							var oFilter = new Filter("Land1", FilterOperator.Contains, sValue);
						} else {
							var oFilter = new Filter("Landx50", FilterOperator.Contains, sValue);
						}
						var oBinding = oEvent.getParameter("itemsBinding");
						oBinding.filter([oFilter]);
					},
					confirm: function (oEvent) {
						var Foreign = oEvent.getParameters().selectedItem.mProperties.value
						that.getView().getModel("ForeignTLocalMDL").setProperty("/CountryText", Foreign);
					},
					items: {
						path: 'CountryModelPhone>/',
						template: new sap.m.DisplayListItem({
							label: '{CountryModelPhone>Land1}',
							value: '{CountryModelPhone>Landx50}',
							type: 'Active'
						})
					}
				});

				that.getView().addDependent(that.valueHelpLang);
			}

			that.valueHelpLang.open();
		},

		//value help country Visa
		handleCountryVisa: function (oEvent) {
			this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
			this.aKeys = ["Land1"];
			this.aDescr = ["Landx50"];
			var oValueHelpDialog = new ValueHelpDialog({
				basicSearchText: "",
				title: "Select Country",
				supportMultiselect: false,
				supportRanges: false,
				supportRangesOnly: false,
				key: this.aKeys[0],
				descriptionKey: this.aDescr[0],
				stretch: sap.ui.Device.system.phone,
				ok: function (oControlEvent) {
					that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
					that.getView().getModel("VisaLocalMDL").setProperty("/Land1", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
					that.getView().getModel("VisaLocalMDL").setProperty("/CountryDesc", oControlEvent.getParameters("tokens").tokens[0].getProperty("text"));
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
				cols: [
					// 	{
					// 	label: "Country Key",
					// 	template: "Land1"
					// }, 
					{
						label: "Country Description",
						template: "Landx50"
					}
				]
			});
			oValueHelpDialog.getTable().setModel(oColModel, "columns");
			// oValueHelpDialog.getTable().setModel(this.getModel());
			oValueHelpDialog.getTable().setModel(this.getOwnerComponent().getModel());
			if (oValueHelpDialog.getTable().bindRows) {
				oValueHelpDialog.getTable().bindRows("/CountryDescSet", null, null);
			}
			// var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
			// 	advancedMode: true,
			// 	filterBarExpanded: false,
			// 	showGoOnFB: false,
			// 	searchEnabled: true,
			// 	showFilterConfiguration: false,
			// 	useToolbar: true
			// });
			// if (oFilterBar.setBasicSearch) {
			// 	oFilterBar.setBasicSearch(new sap.m.SearchField({
			// 		showSearchButton: true,
			// 		placeholder: "Enter Country",
			// 		liveChange: function(event) {
			// 			var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
			// 			var oFilter1 = new sap.ui.model.Filter("Land1", "Contains", (event.getSource().getValue()));
			// 			var oFilter2 = new sap.ui.model.Filter("Landx50", "Contains", (event.getSource().getValue()));
			// 			var oFilterArray = new Filter([oFilter1, oFilter2], false);
			// 			bindingInfo.filter([oFilterArray]);
			// 			// bindingInfo.filter([oFilter1, oFilter2]);
			// 		},
			// 		search: function(event) {
			// 			var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
			// 			var oFilter1 = new sap.ui.model.Filter("Land1", "Contains", (event.getSource().getValue()));
			// 			var oFilter2 = new sap.ui.model.Filter("Landx50", "Contains", (event.getSource().getValue()));
			// 			var oFilterArray = new Filter([oFilter1, oFilter2], false);
			// 			bindingInfo.filter([oFilterArray]);
			// 		}
			// 	}));
			// }
			// oValueHelpDialog.setFilterBar(oFilterBar);
			oValueHelpDialog.open();
			oValueHelpDialog.update();
		},

		//Country Visa Dropdown Set for Mobile Device
		handleCountryVisaP: function () {
			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.read("/CountryDescSet()", {
				success: function (oData, response) {
					sap.ui.core.BusyIndicator.hide();
					CountryVisaModelPhone.setData(oData.results);
					that.getCountryVisa();
				},
				error: (that._fBackEndInvocationError)
			});
		},
		getCountryVisa: function (oData) {
			if (!that.valueHelpVisa) {
				that.valueHelpVisa = new sap.m.SelectDialog({
					title: 'Select Religion',
					contentHeight: '50%',
					contentWidth: '50%',
					search: function (oEvent) {
						var sValue = oEvent.getParameter("value");
						if (/\d/.test(sValue)) {
							var oFilter = new Filter("Land1", FilterOperator.Contains, sValue);
						} else {
							var oFilter = new Filter("Landx50", FilterOperator.Contains, sValue);
						}
						var oBinding = oEvent.getParameter("itemsBinding");
						oBinding.filter([oFilter]);
					},
					confirm: function (oEvent) {
						that.getView().getModel("VisaLocalMDL").setProperty("/CountryDesc", oEvent.getParameters().selectedItem.mProperties.value);

					},
					items: {
						path: 'CountryVisaModelPhone>/',
						template: new sap.m.DisplayListItem({
							label: '{CountryVisaModelPhone>Land1}',
							value: '{CountryVisaModelPhone>Landx50}',
							type: 'Active'
						})
					}
				});

				that.getView().addDependent(that.valueHelpVisa);
			}

			that.valueHelpVisa.open();
		},

		//F4 help Religion
		handleReligion: function (oEvent) {
			this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
			this.aKeys = ["Konfe"];
			this.aDescr = ["Ktext"];
			var oValueHelpDialog = new ValueHelpDialog({
				basicSearchText: "",
				title: "Select Religion",
				supportMultiselect: false,
				supportRanges: false,
				supportRangesOnly: false,
				key: this.aKeys[0],
				descriptionKey: this.aDescr[0],
				stretch: sap.ui.Device.system.phone,
				ok: function (oControlEvent) {
					that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/Konfe", oControlEvent.getParameters("tokens").tokens[0].getProperty(
						"key"));
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/Ktext", oControlEvent.getParameters("tokens").tokens[0].getProperty(
						"text"));

					//Validate Attachment Gender
					var ReqReligionAttchmnt = false;
					if (that.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe") !== that.getView().getModel(
						"InfoDetailLocalMDLOldValue").getProperty("/Konfe")) {
						ReqReligionAttchmnt = true;
					}
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqReligionAttchmnt", ReqReligionAttchmnt);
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
				cols: [
					// 	{
					// 	label: "Religion Key",
					// 	template: "Konfe"
					// },
					{

						label: "Religion Description",
						template: "Ktext"
					}
				]
			});
			oValueHelpDialog.getTable().setModel(oColModel, "columns");
			// oValueHelpDialog.getTable().setModel(this.getModel());
			oValueHelpDialog.getTable().setModel(this.getOwnerComponent().getModel());
			if (oValueHelpDialog.getTable().bindRows) {
				oValueHelpDialog.getTable().bindRows("/ReligionSet", null, null);
			}
			oValueHelpDialog.open();
			oValueHelpDialog.update();
		},

		//Religion Dropdown Set for Mobile Device
		handleReligionP: function () {
			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.read("/ReligionSet()", {
				success: function (oData, response) {
					sap.ui.core.BusyIndicator.hide();
					oInItReligionSetModel.setData(oData.results);
					that.getReligion();
				},
				error: (that._fBackEndInvocationError)
			});
		},

		//Religion Dropdown Set for Mobile Device
		getReligion: function () {
			if (!that.valueHelpReg) {
				that.valueHelpReg = new sap.m.SelectDialog({
					title: 'Select Religion',
					contentHeight: '50%',
					contentWidth: '50%',
					search: function (oEvent) {
						var sValue = oEvent.getParameter("value");
						if (/\d/.test(sValue)) {
							var oFilter = new Filter("Konfe", FilterOperator.Contains, sValue);
						} else {
							var oFilter = new Filter("Ktext", FilterOperator.Contains, sValue);
						}
						var oBinding = oEvent.getParameter("itemsBinding");
						oBinding.filter([oFilter]);
					},
					confirm: function (oEvent) {
						InfoDetailLocalMDL.getProperty("/").Ktext = oEvent.getParameters().selectedItem.getProperty("value");
						InfoDetailLocalMDL.refresh();
						InfoDetailLocalMDL.updateBindings();

						//Validate Attachment Gender
						var ReqReligionAttchmnt = false;
						if (that.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe") !== that.getView().getModel(
							"InfoDetailLocalMDLOldValue").getProperty("/Konfe")) {
							ReqReligionAttchmnt = true;
						}
						that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqReligionAttchmnt", ReqReligionAttchmnt);
						// oValueHelpDialog.close();
					},
					items: {
						path: 'oInItReligionSetModel>/',
						template: new sap.m.DisplayListItem({
							label: '{oInItReligionSetModel>Konfe}',
							value: '{oInItReligionSetModel>Ktext}',
							type: 'Active'
						})
					}
				});

				that.getView().addDependent(that.valueHelpReg);
			}

			that.valueHelpReg.open();
		},


		/* =========================================================== */
		/* event handlers                                              */
		/* =========================================================== */

		/**
		 * Triggered by the table's 'updateFinished' event: after new table
		 * data is available, this handler method updates the table counter.
		 * This should only happen if the update was successful, which is
		 * why this handler is attached to 'updateFinished' and not to the
		 * table's list binding's 'dataReceived' method.
		 * @param {sap.ui.base.Event} oEvent the update finished event
		 * @public
		 */
		onUpdateFinished: function (oEvent) {
			// update the worklist's object counter after the table update
			var sTitle,
				oTable = oEvent.getSource(),
				iTotalItems = oEvent.getParameter("total");
			// only update the counter if the length is final and
			// the table is not empty
			if (iTotalItems && oTable.getBinding("items").isLengthFinal()) {
				sTitle = this.getResourceBundle().getText("worklistTableTitleCount", [iTotalItems]);
			} else {
				sTitle = this.getResourceBundle().getText("worklistTableTitle");
			}
			this.getModel("worklistView").setProperty("/worklistTableTitle", sTitle);
		},

		/**
		 * Event handler when a table item gets pressed
		 * @param {sap.ui.base.Event} oEvent the table selectionChange event
		 * @public
		 */
		onPress: function (oEvent) {
			// The source is the list item that got pressed
			this._showObject(oEvent.getSource());
		},

		/**
		 * Event handler when the share in JAM button has been clicked
		 * @public
		 */
		onShareInJamPress: function () {
			var oViewModel = this.getModel("worklistView"),
				oShareDialog = sap.ui.getCore().createComponent({
					name: "sap.collaboration.components.fiori.sharing.dialog",
					settings: {
						object: {
							id: location.href,
							share: oViewModel.getProperty("/shareOnJamTitle")
						}
					}
				});
			oShareDialog.open();
		},

		onSearch: function (oEvent) {
			if (oEvent.getParameters().refreshButtonPressed) {
				// Search field's 'refresh' button has been pressed.
				// This is visible if you select any master list item.
				// In this case no new search is triggered, we only
				// refresh the list binding.
				this.onRefresh();
			} else {
				var aTableSearchState = [];
				var sQuery = oEvent.getParameter("query");

				if (sQuery && sQuery.length > 0) {
					aTableSearchState = [new Filter("AadharNo", FilterOperator.Contains, sQuery)];
				}
				this._applySearch(aTableSearchState);
			}

		},

		/**
		 * Event handler for refresh event. Keeps filter, sort
		 * and group settings and refreshes the list binding.
		 * @public
		 */
		onRefresh: function () {
			var oTable = this.byId("table");
			oTable.getBinding("items").refresh();
		},

		//Change Mem Type
		onSelectMemType: function (oEvent) {
			// var sMemType = oEvent.getParameters().selectedItem.getProperty("text");
			var sMemType = oEvent.getParameters().selectedItem;
			var aFilters = [];
			if (sMemType) {
				aFilters.push(new sap.ui.model.Filter("Mgart", sap.ui.model.FilterOperator.Contains, sMemType));
				var oBackEndModel = this.getOwnerComponent().getModel();
				oBackEndModel.read("/SearchMembershpFees()", {
					filters: aFilters,
					success: (this._fgetMemAmt),
					error: (this._fBackEndInvocationError)
				});
			}
		},
		_fgetMemAmt: function (oData) {
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/MemAmount", oData.Betrg);
		},

		//Personal Info Bank - Edit
		// onPressEdit: function (oEvent) {
		// 	var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
		// 	// var sPernr = fnGetuser.substring(2, 10);
		// 	var sPernr = "00000002";
		// 	this.getRouter().navTo("object", {
		// 		objectId: sPernr
		// 	});
		// },

		onPressEdit: function (oEvent) {
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/MemTypeEditable", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnEditable", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnSubmit", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/MemAmtEditable", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/FileUploadVisible", true);
			oObjectPage.setShowFooter(true);
		},

		//validate entries for value state
		onPersonalInfoValidate: function () {
			var ValidateFlag = false;
			//Marital Status
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/MaritalStatus")) {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/MaritalStatusVs", "None");
			// } else {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/MaritalStatusVs", "Error");
			// 	ValidateFlag = true;
			// }
			// //Blood Group
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/BloodGroup")) {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/BloodGroupVs", "None");
			// } else {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/BloodGroupVs", "Error");
			// 	ValidateFlag = true;
			// }
			//Aadhar

			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo")) {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "None");
			// } else {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "Error");
			// 	ValidateFlag = true;
			// }

			var aadharno = /^\d{12}$/;
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo")) {
			if (aadharno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "Error");
				ValidateFlag = true;
			}

			//Pan
			var panno = /[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}$/;
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo")) {
			if (panno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo")) && this.getView().getModel(
				"InfoDetailLocalMDL")
				.getProperty("/PanNo")[3].toUpperCase() === "P") {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "Error");
				ValidateFlag = true;
			}
			//Category
			// Captured in TR
			// Commented to remove validation of mandatory filed.
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste")) {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/CategoryVs", "None");
			// } else {
			// 	this.getView().getModel("InfoDetailLocalMDL").setProperty("/CategoryVs", "Error");
			// 	ValidateFlag = true;
			// }
			//PhoneNo
			var phoneno = /^\d{10}$/;
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo")) {
			if (phoneno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo"))) {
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
				// if (emailDomain !== "mahabank.co.in" || emailDomain !== "MAHABANK.CO.IN") {
				if ((emailDomain.includes("mahabank") === true) || (emailDomain.includes("MAHABANK") === true)) {
					// this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "None");
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
					ValidateFlag = true;
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "None");
				}
				// }
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
				ValidateFlag = true;
			}
			//validate Passport
			if ((this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo"))) {
				var pass = /^[A-Za-z0-9]+$/;

				if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo"))) {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/PassportNoVs", "None");
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/PassportNoVs", "Error");
					ValidateFlag = true;
					// return;
				}
			}
			//validate VOTERID
			if ((this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId"))) {
				var pass = /^[A-Za-z0-9]+$/;

				if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId"))) {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/VoterIdVs", "None");
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/VoterIdVs", "Error");
					ValidateFlag = true;
					// return;
				}
			}
			//validate dRIVERLIC ID
			if ((this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId"))) {
				var pass = /^[A-Za-z0-9]+$/;
				if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId"))) {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/DriverLicIdVs", "None");
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/DriverLicIdVs", "Error");
					ValidateFlag = true;
					// return;
				}
			}

			//validate Vehicle 4w
			if ((this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w"))) {
				var pass = /^[A-Za-z0-9]+$/;
				if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w"))) {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_4wVs", "None");
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_4wVs", "Error");
					ValidateFlag = true;
					// return;
				}
			}
			//validate Vehicle 2w
			if ((this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w"))) {
				var pass = /^[A-Za-z0-9]+$/;
				if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w"))) {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_2wVs", "None");
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_2wVs", "Error");
					ValidateFlag = true;
					// return;
				}

			}

			//Validate one level and three level workflow items
			var oneLevelVal = false, threeLevelVal = false;
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/MaritalStatus") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/MaritalStatus")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/BloodGroup") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/BloodGroup")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Ktext") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Ktext")) {
				threeLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Gesch") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Gesch")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/JoinCaste") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste")) {
				threeLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/ActualCaste") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualCaste")) {
				threeLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/JoinSubCategory") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinSubCategory")) {
				threeLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/ActualSubCategory") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualSubCategory")) {
				threeLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/IdentityM1") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/IdentityM1")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/PhoneNo") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Email") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/AadharNo") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/PanNo") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/PassportNo") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/VoterId") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/PranNo") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PranNo")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/DriverLicId") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId")) {
				// threeLevelVal = true; drving license ONE LEVEL
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Vehicle_4w") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/VehicleType2") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/VehicleType2")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Vehicle_2w") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w")) {
				oneLevelVal = true;
			}
			if (this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/VehicleType1") !==
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/VehicleType1")) {
				oneLevelVal = true;
			}

			//Check for oneLevel and threeLevel items
			if (oneLevelVal && threeLevelVal) {
				ValidateFlag = true;
				sap.m.MessageBox.warning("Workflow Level 1 and 3 items can not be submitted in a single request", {
					title: "Informtion"
				});
			}

			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ValidateFlag", ValidateFlag);
		},

		//Attachment Validate while final submit
		onAttachmentValidate: function () {
			var AttachmentSuccess = true;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqAadharAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Aadhar Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqPanAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload PAN Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqPassportAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Passport Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqVoterIdAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Voter ID Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqDriverLicIdAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Driving License Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqCategoryAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Category Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqGenderAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Gender Attachment", {
					title: "Error"
				});
				return;
			}
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqReligionAttchmnt")) {
				AttachmentSuccess = false;
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
				MessageBox.error("Please upload Religion Attachment", {
					title: "Error"
				});
				return;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/AttachmentSuccess", AttachmentSuccess);
		},

		//Mobile No Validation
		onMobNoChange: function (oEvent) {
			var phoneno = /^\d{10}$/;

			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo")) {
			if (phoneno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/MobNumberVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/MobNumberVs", "Error");
				//ValidateFlag = true;
			}
		},

		//Email validation
		onEmailChange: function (oEvent) {
			var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
			if (emailPattern.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email"))) {
				var emailEntered = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email");
				var array = emailEntered.split('@'),
					emailText = array[0],
					emailDomain = array[1];
				// if (emailDomain !== "mahabank.co.in" || emailDomain !== "MAHABANK.CO.IN") {
				if ((emailDomain.includes("mahabank") === true) || (emailDomain.includes("MAHABANK") === true)) {
					// this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "None");
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
					//	ValidateFlag = true;
				} else {
					this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "None");
				}
				// }
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/EmailVs", "Error");
				//		ValidateFlag = true;
			}

		},

		//Aadhar Value Text Validation
		onAadharChange: function (oEvent) {
			var ReqAadharAttchmnt = false;
			var aadharno = /^\d{12}$/;
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo")) {
			if (aadharno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "Error");
				//	ValidateFlag = true;
			}

			//Validate Attachment Aadhar
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo") !== this.getView().getModel(
				"InfoDetailLocalMDLOldValue")
				.getProperty("/AadharNo")) {
				ReqAadharAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqAadharAttchmnt", ReqAadharAttchmnt);
		},

		//Aadhar change dynamic dropdown
		onAadharChange1: function () {
			var aadharno = /^\d{12}$/;
			if (aadharno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/AadharNoVs", "Error");
			}

			//pushing attachment dropdown to fronend
			if (oSelect.getItemByKey("Aadhar") === null && this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo") !== this.getView()
				.getModel("InfoDetailLocalMDLOldValue").getProperty("/AadharNo")) {
				attachmentDrop.results.push({
					text: "Aadhar Change",
					key: "Aadhar",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/AadharNo") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/AadharNo")) {
				// attachmentDrop.results.shift(attachmentDrop.results.filter(function(el) {
				//     el.text != "Aadhar Change";
				//     el.key != "ReqAadharAttchmnt";
				// }));
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Aadhar") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		//Pan Value State Validation
		onPanChange: function (oEvent) {
			var ReqPanAttchmnt = false;
			var panno = /[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}$/;
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo")) {
			if (panno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "Error");
				//	ValidateFlag = true;
			}

			//Validate Attachment Pan
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo") !== this.getView().getModel("InfoDetailLocalMDLOldValue")
				.getProperty(
					"/PanNo")) {
				ReqPanAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqPanAttchmnt", ReqPanAttchmnt);
		},

		onPanChange1: function () {
			var ReqPanAttchmnt = false;
			var panno = /[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}$/;
			if (panno.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PANVs", "Error");
			}

			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("Pan") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo") !== this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/PanNo")) {
				attachmentDrop.results.push({
					text: "PAN Change",
					key: "Pan",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/PanNo") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/PanNo")) {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Pan") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onPassportChange: function (oEvent) {


			//Validate Attachment Passport
			var ReqPassportAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo") !== this.getView().getModel(
				"InfoDetailLocalMDLOldValue").getProperty("/PassportNo")) {
				ReqPassportAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqPassportAttchmnt", ReqPassportAttchmnt);
		},

		onPassportChange1: function () {
			//validate Passport
			var pass = /^[A-Za-z0-9]+$/;
			if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PassportNoVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/PassportNoVs", "Error");
				// return;
			}

			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("Passport") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo") !== this.getView().getModel(
					"InfoDetailLocalMDLOldValue")
					.getProperty("/PassportNo")
				&& this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNoVs") == "None") {
				attachmentDrop.results.push({
					text: "Passport Change",
					key: "Passport",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/PassportNo") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/PassportNo")
				|| this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNoVs") == "Error") {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Passport") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onVoterIdChange: function (oEvent) {
			//Validate Attachment VoterId
			var ReqVoterIdAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId") !== this.getView().getModel(
				"InfoDetailLocalMDLOldValue")
				.getProperty("/VoterId")) {
				ReqVoterIdAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqVoterIdAttchmnt", ReqVoterIdAttchmnt);
		},

		onVoterIdChange1: function () {
			//validate Voter id
			var pass = /^[A-Za-z0-9]+$/;
			if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/VoterIdVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/VoterIdVs", "Error");
				// return;
			}

			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("VoterId") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId") !== this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/VoterId")
				&& this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterIdVs") == "None") {
				attachmentDrop.results.push({
					text: "VoterId Change",
					key: "VoterId",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/VoterId") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/VoterId")
				|| this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterIdVs") == "Error") {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "VoterId") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onDriverLicIdChange: function (oEvent) {
			//Validate Attachment DriverLicId
			var ReqDriverLicIdAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId") !== this.getView().getModel(
				"InfoDetailLocalMDLOldValue").getProperty("/DriverLicId")) {
				ReqDriverLicIdAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqDriverLicIdAttchmnt", ReqDriverLicIdAttchmnt);
		},

		onDriverLicIdChange1: function (oEvent) {
			//validate Voter id
			var pass = /^[A-Za-z0-9]+$/;
			if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/DriverLicIdVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/DriverLicIdVs", "Error");
				// return;
			}

			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("DriverLicense") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId") !== this.getView().getModel(
					"InfoDetailLocalMDLOldValue")
					.getProperty("/DriverLicId")
				&& this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicIdVs") == "None") {
				attachmentDrop.results.push({
					text: "Driver License Change",
					key: "DriverLicense",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/DriverLicId") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/DriverLicId")
				|| this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicIdVs") == "Error") {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "DriverLicense") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onCategoryChange: function (oEvent) {
			//Validate Attachment Category
			var ReqCategoryAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste") !== this.getView().getModel(
				"InfoDetailLocalMDLOldValue").getProperty("/JoinCaste")) {
				ReqCategoryAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqCategoryAttchmnt", ReqCategoryAttchmnt);
		},

		onCategoryChange1: function () {
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("Category") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste") !== this.getView().getModel("InfoDetailLocalMDLOldValue")
					.getProperty(
						"/JoinCaste")) {
				attachmentDrop.results.push({
					text: "Category Change",
					key: "Category",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/JoinCaste") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/JoinCaste")) {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Category") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onGenderChange: function (oEvent) {
			//Validate Attachment Gender
			var ReqGenderAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Gesch") !== this.getView().getModel("InfoDetailLocalMDLOldValue")
				.getProperty(
					"/Gesch")) {
				ReqGenderAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqGenderAttchmnt", ReqGenderAttchmnt);
		},

		onActualCategoryChange1: function () {
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("ActualCategory") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualCaste") !== this.getView().getModel("InfoDetailLocalMDLOldValue")
					.getProperty(
						"/ActualCaste")) {
				attachmentDrop.results.push({
					text: "Actual Category Change",
					key: "ActualCategory",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualCaste") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/ActualCaste") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/ActualCaste")) {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "ActualCategory") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onGenderChange1: function () {
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("Gender") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Gesch") !== this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/Gesch")) {
				attachmentDrop.results.push({
					text: "Gender Change",
					key: "Gender",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Gesch") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/Gesch") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Gesch")) {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Gender") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onReligionChange: function (oEvent) {
			//Validate Attachment Gender
			var ReqReligionAttchmnt = false;
			if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe") !== this.getView().getModel("InfoDetailLocalMDLOldValue")
				.getProperty(
					"/Konfe")) {
				ReqReligionAttchmnt = true;
			}
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqReligionAttchmnt", ReqReligionAttchmnt);
		},

		onReligionChange1: function () {
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("Religion") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe") !== this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/Konfe")) {
				attachmentDrop.results.push({
					text: "Religion Change",
					key: "Religion",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/Konfe") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty("/Konfe")) {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "Religion") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onVehicleFourWChange1: function () {
			//validate vehicle 4w
			var pass = /^[A-Za-z0-9]+$/;
			if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_4wVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_4wVs", "Error");
				// return;
			}
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("VehicleFour") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w") !== this.getView().getModel(
					"InfoDetailLocalMDLOldValue")
					.getProperty("/Vehicle_4w")
				&& this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4wVs") == "None") {
				attachmentDrop.results.push({
					text: "Vehicle Four Wheeler Change",
					key: "VehicleFour",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/Vehicle_4w") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/Vehicle_4w")
				|| this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4wVs") == "Error") {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "VehicleFour") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		onVehicleTwoWChange1: function () {
			//validate vehicle 4w
			var pass = /^[A-Za-z0-9]+$/;
			if (pass.test(this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w"))) {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_2wVs", "None");
			} else {
				this.getView().getModel("InfoDetailLocalMDL").setProperty("/Vehicle_2wVs", "Error");
				// return;
			}
			//pushing attachment dropdown to frontend
			if (oSelect.getItemByKey("VehicleTwo") === null &&
				this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w") !== this.getView().getModel(
					"InfoDetailLocalMDLOldValue")
					.getProperty("/Vehicle_2w")
				&& this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2wVs") == "None") {
				attachmentDrop.results.push({
					text: "Vehicle Two Wheeler Change",
					key: "VehicleTwo",
				});
			} else if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w") == "" || this.getView().getModel(
				"InfoDetailLocalMDL").getProperty("/Vehicle_2w") == this.getView().getModel("InfoDetailLocalMDLOldValue").getProperty(
					"/Vehicle_2w")
				|| this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2wVs") == "Error") {
				for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
					if (attachmentDrop.results[i].key == "VehicleTwo") {
						var index = i;
						var removed = attachmentDrop.results.splice(index, 1);
					}
				}
			}
			oSelect.setModel(oAttachmentJson);
			oAttachmentJson.refresh();
		},

		//Read the type of Attchment user is submitting
		onTypeofAttachmentChange: function (oEvent) {
			var sTypeOfAttchmntSel = oEvent.getParameters().newValue;
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/TypeOfAttchmntSel", sTypeOfAttchmntSel);
		},

		//submit button
		onPressSave: function (oEvent) {
			var sStatus,
				//	sPernr = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Pernr"),
				fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId(),
				sPernr = fnGetuser.substring(2, 7),
				//sPernr = "00000002",

				sMaritalStatus = this.getView().getModel("InfoDetailLocalMDL").getProperty("/MaritalStatus"),
				sBloodGroup = this.getView().getModel("InfoDetailLocalMDL").getProperty("/BloodGroup"),
				sAadharNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/AadharNo"),
				sPanNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PanNo"),
				sJoinCaste = this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinCaste"),
				sActualCaste = this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualCaste"),
				sPhoneNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PhoneNo"),
				sEmail = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Email"),

				sKonfe = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Konfe"),
				sGesch = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Gesch"),
				sJoinSubCategory = this.getView().getModel("InfoDetailLocalMDL").getProperty("/JoinSubCategory"),
				sActualSubCategory = this.getView().getModel("InfoDetailLocalMDL").getProperty("/ActualSubCategory"),
				sIdentityM1 = this.getView().getModel("InfoDetailLocalMDL").getProperty("/IdentityM1"),
				sIdentityM2 = this.getView().getModel("InfoDetailLocalMDL").getProperty("/IdentityM2"),
				sIdentityM3 = this.getView().getModel("InfoDetailLocalMDL").getProperty("/IdentityM3"),
				sPassportNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PassportNo"),
				sVoterId = this.getView().getModel("InfoDetailLocalMDL").getProperty("/VoterId"),
				sDriverLicId = this.getView().getModel("InfoDetailLocalMDL").getProperty("/DriverLicId"),
				sVehicle_4w = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_4w"),
				sVehicleType2 = this.getView().getModel("InfoDetailLocalMDL").getProperty("/VehicleType2"),
				sVehicle_2w = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Vehicle_2w"),
				sVehicleType1 = this.getView().getModel("InfoDetailLocalMDL").getProperty("/VehicleType1"),
				sPranNo = this.getView().getModel("InfoDetailLocalMDL").getProperty("/PranNo"),

				dHeaderToMsgNav = {
					"results": []
				};

			if (oEvent.getParameters().id.includes("Submit")) {
				sStatus = "SUBMITTED";
			}

			this.getView().getModel("InfoDetailLocalMDL").setProperty("/Status", sStatus);
			if (sStatus === "SUBMITTED") {
				this.onPersonalInfoValidate(); // validate Personal Info form
				if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ValidateFlag")) {
					return;
				}

				//Attachment Upload Reference
				//           this.onAttachmentValidate();
				//           if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/AttachmentSuccess") == false) {
				// return;
				//           }

				//Attachment Dynamic dropdown validate
				if (attachmentDrop.results.length > 0) {
					MessageBox.error("Please upload mandatary attachment as indicated under Req. Attachment List", {
						title: "Error"
					});
					return;
				}
			}

			//Attachment Upload Reference

			//	this.onPressUpload();

			//Payload for Submit
			var oTemp_JSON = new JSONModel({
				// "CreatedOn": sReqDate,
				// "Requestno": sReqId,
				// "Status": sStatus,
				// "StatusDesc": "",
				// "CreatedBy": sCreatedBy,
				// "Requesttype": "TA",
				"MaritalStatus": sMaritalStatus,
				"BloodGroup": sBloodGroup,
				"AadharNo": sAadharNo,
				"PanNo": sPanNo,
				"JoinCaste": sJoinCaste,
				"ActualCaste": sActualCaste,
				"PhoneNo": sPhoneNo,
				"Email": sEmail,
				"Konfe": sKonfe,
				"Gesch": sGesch,
				"JoinSubCategory": sJoinSubCategory,
				"ActualSubCategory": sActualSubCategory,
				"IdentityM1": sIdentityM1,
				"IdentityM2": sIdentityM2,
				"IdentityM3": sIdentityM3,
				"PassportNo": sPassportNo,
				"VoterId": sVoterId,
				"PranNo": sPranNo,
				"DriverLicId": sDriverLicId,
				"Vehicle_4w": sVehicle_4w,
				"VehicleType2": sVehicleType2,
				"Vehicle_2w": sVehicle_2w,
				"VehicleType1": sVehicleType1

				// "HeaderToMsgNav": dHeaderToMsgNav
			});
			var oBackEndModel = this.getOwnerComponent().getModel();
			// oBackEndModel.read("/PersonalDataSet(Pernr='" + sPernr + "')",

			sap.ui.core.BusyIndicator.show();
			oBackEndModel.update(
				"/PersonalInfoSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", oTemp_JSON.getData(), {
				success: jQuery.proxy(this._fcreateSuccess, this),
				error: jQuery.proxy(this._fBackEndInvocationError, this)
			});
		},
		_fcreateSuccess: function (oData, response) {
			sap.ui.core.BusyIndicator.hide();
			if (response.headers.statustext === "Success") {

				var Status = that.getView().getModel("InfoDetailLocalMDL").getProperty("/Status");
				var sMsg = "";
				// if (oData.HeaderToMsgNav.results[0].Type === "E") {
				if (response.statusCode !== "204") {
					// for (var i = 0; i < oData.HeaderToMsgNav.results.length; i++) {
					// 	sMsg = sMsg + oData.HeaderToMsgNav.results[i].Message;
					// }
					sap.m.MessageBox.error(sMsg, {
						title: "Error"
					});
				} else {

					// if (Status === "DRAFT") {
					// 	aUploadedAtttachArray = [];
					// 	sap.m.MessageToast.show("Draft Saved");

					// 	that.getView().getModel("ToolingProjectLocalMDL").setProperty("/Requestno", oData.Requestno);
					// 	that.getView().getModel("ToolingProjectLocalMDL").setProperty("/Status", oData.Status);
					// 	that.getView().getModel("ToolingProjectLocalMDL").setProperty("/ReqDate", oData.CreatedOn);
					// 	that.getView().getModel("ToolingProjectLocalMDL").updateBindings();
					// that.getRouter().navTo("worklist");

					// } else {
					sap.m.MessageToast.show("Request Submitted");
					//button invisible code
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", false);
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnEditable", false);
					that.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnSubmit", false);
					that.onPressCancel();
					// that.getRouter().navTo("worklist");
					// }
				}
			} else {
				sap.m.MessageBox.error(response.headers.statustext);
				that.onPressCancel();

			}
		},

		onPressCancel: function () {

			this.getView().getModel("InfoDetailLocalMDL").setProperty("/DataEditable", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/MemTypeEditable", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnEditable", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/BtnSubmit", false);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/MemAmtEditable", true);
			this.getView().getModel("InfoDetailLocalMDL").setProperty("/FileUploadVisible", false);
			oObjectPage.setShowFooter(false);
			var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
			var sPernr = fnGetuser.substring(2, 7);
			var oBackEndModel = this.getOwnerComponent().getModel();
			oBackEndModel.read("/PersonalInfoSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
				// urlParameters: {
				// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
				// },
				success: (this._fGetDetailSuccess),

				error: (this._fBackEndInvocationError)

			});

		},

		// Project Info help suggestion button
		onProjectInfoSectionPress: function (oEvent) {
			var sPath,
				oRequestModel;
			if (oEvent.getSource().getId().includes("idReqInfo")) {
				sPath = jQuery.sap.getResourcePath("zemppersonal/model/SuggestionList.json");
				oRequestModel = new JSONModel(sPath);
			}
			this.openQuickView(oEvent, oRequestModel);
		},
		openQuickView: function (oEvent, oModel) {
			var oButton = oEvent.getSource();

			this.createPopover();

			this._oQuickView.setModel(oModel);

			// delay because addDependent will do a async rerendering and the actionSheet will immediately close without it.

			jQuery.sap.delayedCall(0, this, function () {
				this._oQuickView.openBy(oButton);
			});
		},
		_configQuickView: function (oModel) {
			this.getView().addDependent(this._oQuickView);
			this._oQuickView.close();
			this._oQuickView.setModel(oModel);
		},
		createPopover: function () {
			if (this._oQuickView) {
				this._oQuickView.destroy();
			}

			this._oQuickView = sap.ui.xmlfragment("zemppersonal.Fragment.QuickView", this);
			this.getView().addDependent(this._oQuickView);
		},


		/* =========================================================== */
		/* internal methods                                            */
		/* =========================================================== */

		/**
		 * Shows the selected item on the object page
		 * On phones a additional history entry is created
		 * @param {sap.m.ObjectListItem} oItem selected Item
		 * @private
		 */
		_showObject: function (oItem) {
			this.getRouter().navTo("object", {
				objectId: oItem.getBindingContext().getProperty("Pernr")
			});
		},

		/**
		 * Internal helper method to apply both filter and search state together on the list binding
		 * @param {sap.ui.model.Filter[]} aTableSearchState An array of filters for the search
		 * @private
		 */
		_applySearch: function (aTableSearchState) {
			var oTable = this.byId("table"),
				oViewModel = this.getModel("worklistView");
			oTable.getBinding("items").filter(aTableSearchState, "Application");
			// changes the noDataText of the list in case there are no filter results
			if (aTableSearchState.length !== 0) {
				oViewModel.setProperty("/tableNoDataText", this.getResourceBundle().getText("worklistNoDataWithSearchText"));
			}
		},

		// /switch user - for others
		onPressSwitchUser: function () {
			if (!this._idOpenDialogSwitchUser) {
				this._idOpenDialogSwitchUser = sap.ui.xmlfragment(
					"zemppersonal.Fragment.SwitchUser", this);
				this.getView().addDependent(this._idOpenDialogSwitchUser);
			}
			this._idOpenDialogSwitchUser.open();
		},
		onPressOKSwitchUser: function () {
			sOthersPerrn = sap.ui.getCore().byId("idOthersPerrn").getValue();
			if (sOthersPerrn.trim() !== "") {
				// oModelData.OtherPerrn = sOthersPerrn;
				// oModel.updateBindings(true);     

				this.getView().byId("idOthersSwitchUserBtn").setType("Emphasized");
				this.getView().byId("idSelfSwitchUserBtn").setType("Transparent");
				sap.ui.getCore().byId("idOthersPerrn").setValue("");
				this._idOpenDialogSwitchUser.close();
				this.resetPageData();
			} else {
				MessageToast.show("Enter Employee Number");
			}
		},

		onPressCancelSwitchUser: function () {
			sap.ui.getCore().byId("idOthersPerrn").setValue("");
			this._idOpenDialogSwitchUser.close();
			// this.getView().byId("idSwtchUserBtn").setState(false);
		},

		onPressSelfUser: function (oEvent) {
			if (oEvent.getSource().getType() !== "Emphasized") {
				sOthersPerrn = "";
				this.getView().byId("idOthersSwitchUserBtn").setType("Transparent");
				this.getView().byId("idSelfSwitchUserBtn").setType("Emphasized");
				this.resetPageData();
			} else {
				MessageToast.show("Already in self mode");
			}
		},

		resetPageData: function () {
			var oBackEndModel = this.getOwnerComponent().getModel();

			//Displaying Header details

			oBackEndModel.read("/AppHeaderSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
				// urlParameters: {
				// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
				// },
				success: (this._fGetHeaderSuccess1),

				error: (this._fBackEndInvocationError)

			});

		},

		_fGetHeaderSuccess1: function (oData) {
			if (oData.Status === "Success") {
				var oBackEndModel = that.getOwnerComponent().getModel();
				var InfoDetailHeaderLocalMDL = new JSONModel([]);
				that.setModel(InfoDetailHeaderLocalMDL, "InfoDetailHeaderLocalMDL");
				InfoDetailHeaderLocalMDL.setSizeLimit("10000");
				that.getView().getModel("InfoDetailHeaderLocalMDL").setData(oData);
				var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
				var sPernr = fnGetuser.substring(2, 7);
				//		sPernr = "00013859";
				//		var sHeaderPernr = sPernr.substring(3, 8) ;
				var sHeaderPernr = sPernr;
				that.getView().getModel("InfoDetailHeaderLocalMDL").setProperty("/Pernr", sHeaderPernr);
				if (sOthersPerrn !== "") {
					that.getView().getModel("InfoDetailHeaderLocalMDL").setProperty("/Pernr", sOthersPerrn);
				}

				oBackEndModel.read("/PersonalInfoSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
					// urlParameters: {
					// 	"$expand": "HeaderToAttachNav,HeaderToApprovNav,HeaderToMsgNav"
					// },
					success: (that._fGetDetailSuccess),

					error: (that._fBackEndInvocationError)

				});

				var aFilters = [];
				// aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
				// aFilters.push(new sap.ui.model.Filter("OthersPernr", sap.ui.model.FilterOperator.EQ, sOthersPerrn));
				if (sOthersPerrn !== "") {
					aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sOthersPerrn));
				} else {
					aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, sPernr));
				}

				oBackEndModel.read("/LanguagesKnownSet(Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
					// filters: aFilters,
					success: (that._fGetLanguagesKnownSuccess),
					error: (that._fBackEndInvocationError)
				});

				// oBackEndModel.read("/LanguagesKnownSet()", {
				// 	filters: aFilters,
				// 	success: (that._fGetLanguagesKnownSuccess),
				// 	error: (that._fBackEndInvocationError)
				// });

				oBackEndModel.read("/ForeignTourSet()", {
					filters: aFilters,
					success: (that._fGetForeignTSuccess),
					error: (that._fBackEndInvocationError)
				});

				oBackEndModel.read("/VisaInfoSet()", {
					filters: aFilters,
					success: (that._fGetVisaSuccess),
					error: (that._fBackEndInvocationError)
				});

			} else {
				sOthersPerrn = "";
				sap.m.MessageBox.error(oData.Status);
			}
		},

		//verify type of file uploaded
		verifytypeofFileUpload: function (sTypeOfAttchmntSel) {
			if (sTypeOfAttchmntSel.indexOf("Aadhar") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqAadharAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Pan") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqPanAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Passport") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqPassportAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Voter") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqVoterIdAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Driver") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqDriverLicIdAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Category") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqCategoryAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Gender") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqGenderAttchmnt", false);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Religion") > -1) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/ReqReligionAttchmnt", false);
				return;
			}
		},

		//Allow correct attachment upload
		checkCorrectAttchmntUpload: function (sTypeOfAttchmntSel) {
			// var sallowAttchmntUpload = false;
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", false);
			if (sTypeOfAttchmntSel.indexOf("Aadhar") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqAadharAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Pan") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqPanAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Passport") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty(
				"/ReqPassportAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Voter") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqVoterIdAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Driver") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty(
				"/ReqDriverLicIdAttchmnt") == true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Category") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty(
				"/ReqCategoryAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Gender") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqGenderAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
			if (sTypeOfAttchmntSel.indexOf("Religion") > -1 && this.getView().getModel("InfoDetailLocalMDL").getProperty(
				"/ReqReligionAttchmnt") ==
				true) {
				that.getView().getModel("InfoDetailLocalMDL").setProperty("/allowAttchmntUpload", true);
				return;
			}
		},

		onfile_Attach1: function (oEvent) {
			var oFileUploader = oEvent.getSource();

			var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
			//		oFileUploader.removeAllHeaderParameters(oCustomerHeaderToken);	//Uncommented and added for TR - S4DK901474
			//	oEvent.getSource().removeAllItems();

			// Header Token
			var oCustomerHeaderToken = new sap.ui.unified.FileUploaderParameter({
				name: "x-csrf-token",
				value: "securityTokenFromModel"
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderToken);

			// Header Slug
			var oCustomerHeaderSlug = new sap.ui.unified.FileUploaderParameter({
				name: "slug",
				value: oEvent.getParameter("fileName")
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderSlug);

			var sAppName = oEvent.getSource().getValue();
			// if (filename.slice(filename.length - 4, filename.length) === ".pdf" || filename.slice(filename.length - 4, filename.length) ===
			// ".PDF") {
			var files = oEvent.getParameter("files");
			var file = files[0];
			var reader = new FileReader();

			//var obj = {
			//               "FileContent": fileContent,
			//               "FileID": Math.floor(Math.random() * 143143),
			//           };

			var oModel = this.getView().getModel("ProjectData");
			var oModelData = oModel.getData();
			var obj = {
				"FileContent": fileContent,
				"FileID": Math.floor(Math.random() * 143143),
			};
			oModelData.Attachments = [];
			oModelData.Attachments.push(obj);

			//	var sMimeType = file.type;
			// reader.onload = (function(readerEvt) {
			that.getView().getModel("InfoDetailLocalMDL").setProperty("/AppName", sAppName);
			// 	return function(e) {
			// 		if (!e) {
			// 			var binaryString = reader.content;
			// 		} else {
			// 			var binaryString = e.target.result;
			// 		}
			// 		var a = btoa(binaryString);
			// 		that.getView().getModel("InfoDetailLocalMDL").setProperty("/Value", a);
			// 		// IFileContentSet: [{
			// 		// Line: a
			// 		// }]
			// 	};
			// })(file).bind(this);
			// //For IE - Start
			// if (FileReader.prototype.readAsBinaryString === undefined) {
			// 	FileReader.prototype.readAsBinaryString = function(fileData) {
			// 		var binary = "";
			// 		var pt = this;
			// 		var reader = new FileReader();
			// 		reader.onload = function(e) {
			// 			var bytes = new Uint8Array(reader.result);
			// 			var length = bytes.byteLength;
			// 			for (var i = 0; i < length; i++) {
			// 				binary += String.fromCharCode(bytes[i]);
			// 			}
			// 			//pt.result  - readonly so assign content to another property
			// 			pt.content = binary;
			// 			pt.onload(); // thanks to @Denis comment
			// 		};
			// 		reader.readAsArrayBuffer(fileData);
			// 	};
			// }
			// // End
			// reader.readAsBinaryString(file);
		},

		onUploadPress: function () {
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqAadharAttchmnt") 
			//     || this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqPanAttchmnt")
			//     || this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqPassportAttchmnt")
			//     || this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqVoterIdAttchmnt")
			//     || this.getView().getModel("InfoDetailLocalMDL").getProperty("/ReqDriverLicIdAttchmnt")) { 

			// var sTypeOfAttchmntSel = this.getView().getModel("InfoDetailLocalMDL").getProperty("/TypeOfAttchmntSel");
			// this.checkCorrectAttchmntUpload(sTypeOfAttchmntSel);
			// if (this.getView().getModel("InfoDetailLocalMDL").getProperty("/allowAttchmntUpload")) { 

			if (attachmentDrop.results.length > 0 && this.getView().getModel("InfoDetailLocalMDL").getProperty("/AppName") !== "") {

				var oModel = this.getView().getModel("ProjectData");
				var oModelData = oModel.getData();
				var that = this;
				var i = this.getOwnerComponent().getModel();
				var c = new sap.ui.unified.FileUploaderParameter({
					name: "x-csrf-token",
					value: i.getSecurityToken()
				});
				if (sOthersPerrn !== "") {
					sPernr = sOthersPerrn;
				}
				//	var sValue = this.getView().getModel("InfoDetailLocalMDL").getProperty("/Value");

				var sTypeOfAttchmntSel1 = that.getView().getModel("InfoDetailLocalMDL").getProperty("/TypeOfAttchmntSel1");
				var sFileName = that.getView().getModel("InfoDetailLocalMDL").getProperty("/AppName");

				this.token = c.getProperty("value");
				this.slug = sPernr + "|" + sTypeOfAttchmntSel1 + "|" + sFileName + "|Personal_Info";
				var e = {
					"x-csrf-token": this.token,
					slug: this.slug
				};
				sap.ui.core.BusyIndicator.show(0);

				jQuery.ajax({
					type: "POST",
					url: oServiceModel.sServiceUrl + "/UploadDocSet",
					headers: e,
					cache: false,
					contentType: false,
					processData: false,
					data: oModelData.Attachments[0].FileContent,
					async: true,
					success: function (oData, response) {

						sap.ui.core.BusyIndicator.hide();
						// if (response.headers.statustext === "Success") {
						// var sTypeOfAttchmntSel = that.getView().getModel("InfoDetailLocalMDL").getProperty("/TypeOfAttchmntSel");
						//                  that.verifytypeofFileUpload(sTypeOfAttchmntSel);

						// //pushing details in fronend table to show attachment added
						//                  var sAttmntFileName = that.getView().getModel("InfoDetailLocalMDL").getProperty("/AppName");
						//                  var AttachdData = that.getView().getModel("AttachdTableMDL").getData();
						//                  AttachdData.push({
						//                      "Typeofattmnt": sTypeOfAttchmntSel,
						//                      "AttmntName": sAttmntFileName
						//                  });
						//                  that.getView().getModel("AttachdTableMDL").setData(AttachdData);

						var sTypeOfAttchmntSel1 = that.getView().getModel("InfoDetailLocalMDL").getProperty("/TypeOfAttchmntSel1");
						for (var i = 0; i <= attachmentDrop.results.length - 1; i++) {
							if (attachmentDrop.results[i].key == sTypeOfAttchmntSel1) {
								var index = i;
								var removed = attachmentDrop.results.splice(index, 1);
							}
						}

						oSelect.setModel(oAttachmentJson);
						oAttachmentJson.refresh();
						that.getView().getModel("InfoDetailLocalMDL").setProperty("/AppName", "");
						MessageToast.show("Uploaded successfully");



					},
					error: function () {
						sap.ui.core.BusyIndicator.hide();
						MessageToast.show("File Uploading failed as previous request is pending or some internal exception occured.Please refresh the page");
						that.onPressCancel();
					}
				});

			} else {
				MessageBox.error("Attachment for the field selected is either uploaded or not required.", {
					title: "Error"
				});
			}
		},

		//ForeignT Attachment
		onfile_Attach2: function (oEvent) {
			var oFileUploader = oEvent.getSource();
			var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
			uploadSuccessForeignT = false;
			// Header Token
			var oCustomerHeaderToken = new sap.ui.unified.FileUploaderParameter({
				name: "x-csrf-token",
				value: "securityTokenFromModel"
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderToken);

			// Header Slug
			var oCustomerHeaderSlug = new sap.ui.unified.FileUploaderParameter({
				name: "slug",
				value: oEvent.getParameter("fileName")
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderSlug);

			var sAppName = oEvent.getSource().getValue();
			var files = oEvent.getParameter("files");
			var file = files[0];
			var reader = new FileReader();

			var oModel2 = this.getView().getModel("ProjectData2");
			var oModelData2 = oModel2.getData();
			var obj2 = {
				"FileContent": fileContent,
				"FileID": Math.floor(Math.random() * 143143)
			};
			oModelData2.Attachments = [];
			oModelData2.Attachments.push(obj2);

			that.getView().getModel("ForeignTLocalMDL").setProperty("/AppName", sAppName);
		},
		onUploadPress2: function () {
			if (this.getView().getModel("ForeignTLocalMDL").getProperty("/AppName")) {
				var oModel2 = this.getView().getModel("ProjectData2");
				var oModelData2 = oModel2.getData();
				var that = this;
				var i = this.getOwnerComponent().getModel();
				var c = new sap.ui.unified.FileUploaderParameter({
					name: "x-csrf-token",
					value: i.getSecurityToken()
				});
				if (sOthersPerrn !== "") {
					sPernr = sOthersPerrn;
				}

				var sTypeOfAttchmntSel1 = "NA";
				var sFileName = that.getView().getModel("ForeignTLocalMDL").getProperty("/AppName");

				this.token = c.getProperty("value");
				this.slug = sPernr + "|" + sTypeOfAttchmntSel1 + "|" + sFileName + "|Foreign_Tour";
				var e = {
					"x-csrf-token": this.token,
					slug: this.slug
				};
				sap.ui.core.BusyIndicator.show(0);

				jQuery.ajax({
					type: "POST",
					url: oServiceModel.sServiceUrl + "/UploadDocSet",
					headers: e,
					cache: false,
					contentType: false,
					processData: false,
					data: oModelData2.Attachments[0].FileContent,
					async: true,
					success: function () {
						sap.ui.core.BusyIndicator.hide();
						uploadSuccessForeignT = true;
						//	that.getView().getModel("ForeignTLocalMDL").setProperty("/AppName", "");
						MessageToast.show("Uploaded successfully");
					},
					error: function () {
						sap.ui.core.BusyIndicator.hide();
						MessageToast.show("File Uploading failed as previous request is pending or some internal exception occured");
					}
				});
			} else {
				sap.m.MessageBox.error("Please browse and select file to upload");
			}
		},

		//Visa Attachment
		onfile_Attach3: function (oEvent) {
			var oFileUploader = oEvent.getSource();
			var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
			uploadSuccessVisa = false;

			// Header Token
			var oCustomerHeaderToken = new sap.ui.unified.FileUploaderParameter({
				name: "x-csrf-token",
				value: "securityTokenFromModel"
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderToken);

			// Header Slug
			var oCustomerHeaderSlug = new sap.ui.unified.FileUploaderParameter({
				name: "slug",
				value: oEvent.getParameter("fileName")
			});
			oFileUploader.addHeaderParameter(oCustomerHeaderSlug);

			var sAppName = oEvent.getSource().getValue();
			var files = oEvent.getParameter("files");
			var file = files[0];
			var reader = new FileReader();

			var oModel3 = this.getView().getModel("ProjectData3");
			var oModelData3 = oModel3.getData();
			var obj3 = {
				"FileContent": fileContent,
				"FileID": Math.floor(Math.random() * 143143)
			};
			oModelData3.Attachments = [];
			oModelData3.Attachments.push(obj3);

			that.getView().getModel("VisaLocalMDL").setProperty("/AppName", sAppName);
		},
		onUploadPress3: function () {
			if (this.getView().getModel("VisaLocalMDL").getProperty("/AppName")) {

				var oModel3 = this.getView().getModel("ProjectData3");
				var oModelData3 = oModel3.getData();
				var that = this;
				var i = this.getOwnerComponent().getModel();
				var c = new sap.ui.unified.FileUploaderParameter({
					name: "x-csrf-token",
					value: i.getSecurityToken()
				});
				if (sOthersPerrn !== "") {
					sPernr = sOthersPerrn;
				}

				var sTypeOfAttchmntSel1 = "NA";
				var sFileName = that.getView().getModel("VisaLocalMDL").getProperty("/AppName");

				this.token = c.getProperty("value");
				this.slug = sPernr + "|" + sTypeOfAttchmntSel1 + "|" + sFileName + "|Visa";
				var e = {
					"x-csrf-token": this.token,
					slug: this.slug
				};
				sap.ui.core.BusyIndicator.show(0);

				jQuery.ajax({
					type: "POST",
					url: oServiceModel.sServiceUrl + "/UploadDocSet",
					headers: e,
					cache: false,
					contentType: false,
					processData: false,
					data: oModelData3.Attachments[0].FileContent,
					async: true,
					success: function () {
						sap.ui.core.BusyIndicator.hide();
						uploadSuccessVisa = true;
						//	that.getView().getModel("VisaLocalMDL").setProperty("/AppName", "");
						MessageToast.show("Uploaded successfully");
					},
					error: function () {
						sap.ui.core.BusyIndicator.hide();
						MessageToast.show("File Uploading failed as previous request is pending or some internal exception occured");
					}
				});
			} else {
				sap.m.MessageBox.error("Please browse and select file to upload");
			}
		},

		//Footer show only for Personal Info
		onChangeSection: function (oEvent) {
			var oTitle = oEvent.getParameters().section._sInternalTitle;
			if (oTitle == "Languages Known") {
				oObjectPage.setShowFooter(false);
			}
			if (oTitle == "Foreign Travel Details") {
				oObjectPage.setShowFooter(false);
			}
			if (oTitle == "Visa Details") {
				oObjectPage.setShowFooter(false);
			}
			if (oTitle == "Personal Information" && this.getView().getModel("InfoDetailLocalMDL").getProperty("/DataEditable") == true) {
				oObjectPage.setShowFooter(true);
			}
		},

		// //DATE VALIDATION
		// ValidFromVisaChange: function(oEvent) {
		// 	var sSelectedBegDate = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
		// 	var sTodayDate = new Date();
		// 	if (sSelectedBegDate < sTodayDate) {
		// 		that.getView().getModel("VisaLocalMDL").setProperty("/ValidFromVisaVs", "None");
		// 	} else {
		// 		that.getView().getModel("VisaLocalMDL").setProperty("/ValidFromVisaVs", "Error");
		// 		var msg = "Begin Date should not exceed Today's Date";
		// 		MessageBox.success(msg, {
		// 			title: "Information"
		// 		});
		// 	}

		// },

		ValidToVisaChange: function (oEvent) {
			var sSelectedBegDate = this.getView().getModel("VisaLocalMDL").getProperty("/ValidFrom");
			var sSelectedEndDate = this.getView().getModel("VisaLocalMDL").getProperty("/ValidTo");
			var sTodayDate = new Date();
			if (sSelectedEndDate > sSelectedBegDate) {
				that.getView().getModel("VisaLocalMDL").setProperty("/ValidToVisaVs", "None");
			} else {
				that.getView().getModel("VisaLocalMDL").setProperty("/ValidToVisaVs", "Error");
				var msg = "End Date should always be greater than Begin Date";
				MessageBox.success(msg, {
					title: "Information"
				});
			}
		},

		StartDateForeignTChange: function (oEvent) {
			var sSelectedBegDate = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
			var sTodayDate = new Date();
			if (sSelectedBegDate < sTodayDate) {
				that.getView().getModel("ForeignTLocalMDL").setProperty("/StartDateForeignTVs", "None");
			} else {
				that.getView().getModel("ForeignTLocalMDL").setProperty("/StartDateForeignTVs", "Error");
				var msg = "Begin Date should not exceed Today's Date";
				MessageBox.success(msg, {
					title: "Information"
				});
			}

		},

		EndDateForeignTChange: function (oEvent) {
			var sSelectedBegDate = this.getView().getModel("ForeignTLocalMDL").getProperty("/Sdate");
			var sSelectedEndDate = this.getView().getModel("ForeignTLocalMDL").getProperty("/Edate");
			var sTodayDate = new Date();
			if (sSelectedEndDate > sSelectedBegDate && sSelectedEndDate < sTodayDate) {
				that.getView().getModel("ForeignTLocalMDL").setProperty("/EndDateForeignTVs", "None");
			} else {
				that.getView().getModel("ForeignTLocalMDL").setProperty("/EndDateForeignTVs", "Error");
				var msg = "End Date should always be greater than Begin Date or End date should be less than Today's date";
				MessageBox.success(msg, {
					title: "Information"
				});
			}
		}

		// onPressUpload1: function(oEvent) {
		// 	var oModel = this.getView().getModel("ProjectData");
		// 	var oServiceModel = this.getView().getModel();
		// 	var oModelData = oModel.getData();
		// 	var iLength = oModelData.Attachments.length;
		// 	for (var k = 0; k < iLength; k++) {
		// 		var p = 0;
		// 		// Header Slug
		// 		var oCustomerHeaderSlug = new sap.ui.unified.FileUploaderParameter({
		// 			name: "slug",
		// 			value: oEvent.getParameter("fileName")
		// 		});
		// 		oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
		// 		var that = this;
		// 		var i = this.getView().getModel();
		// 		var c = new sap.ui.unified.FileUploaderParameter({
		// 			name: "x-csrf-token",
		// 			value: i.getSecurityToken()
		// 		});
		// 		this.token = c.getProperty("value");
		// 		this.slug = oModelData.Perrn;
		// 		var e = {
		// 			"x-csrf-token": this.token,
		// 			slug: this.slug
		// 		};
		// 		//    Busy.show(0);
		// 		jQuery.ajax({
		// 			type: "POST",
		// 			url: oServiceModel.sServiceUrl + "/UploadDocSet",
		// 			headers: e,
		// 			cache: false,
		// 			contentType: false,
		// 			processData: false,
		// 			data: oModelData.Attachments[k].FileContent,
		// 			async: true,
		// 			success: function(e) {
		// 				p++;
		// 				if (iLength === p) {
		// 					//      Busy.hide();
		// 					oModelData.Attachments = [];
		// 					// MessageToast.show("Uploaded successfully");
		// 				}
		// 			},
		// 			error: function(e) {
		// 				//               Busy.hide();
		// 				var o = new DOMParser;
		// 				var a = o.parseFromString(e.responseText, "application/xml");
		// 				MessageToast.show(a.documentElement.textContent);
		// 				//d.getView().getModel("ProjectData").getData().Description = "";
		// 				that.getView().getModel("ProjectData").refresh(true);
		// 			}
		// 		});
		// 	}
		// }//

	});
});