sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/Dialog",
  "sap/m/Label",
  "sap/m/Text",
  "sap/m/Input",
  "sap/m/Button",
  "sap/m/library",
  "sap/m/UploadCollectionParameter",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
  "zterminalreq/model/formatter"
],
	/**
	 * @param {typeof sap.ui.core.mvc.Controller} Controller
	 */
  function (Controller, JSONModel, MessageBox, Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator, ValueHelpDialog, formatter) {
    "use strict";
    var that, PfLocalMDL, oLOPModel, oLoansModel;
    return Controller.extend("zterminalreq.controller.PF", {
      onInit: function () {
        that = this;
        var oClaimHistoryModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(oClaimHistoryModel, "oClaimHistoryModel");
        var oPayDetailsModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(oPayDetailsModel, "oPayDetailsModel");
        var oAttachModel = new sap.ui.model.json.JSONModel([]);
this.getView().setModel(oAttachModel, "AttachModel");
        // var AttachmentModel = new sap.ui.model.json.JSONModel();
        // this.getView().setModel(AttachmentModel, "AttachmentModel");
        this.getOwnerComponent().getRouter().getRoute("PF").attachPatternMatched(this._onObjectMatched, this);
        oLoansModel = new sap.ui.model.json.JSONModel([]);
        this.getView().byId("idLoansTable").setModel(oLoansModel, 'oLoansModel');
      },

      _onObjectMatched: function () {
        var LOPModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(LOPModel, "LOPModel");
      },
      // Get details of other user
      onPressSwitchUser: function (oEvent) {
        MasterView.onPressSwitchUser(oEvent, this, "PfLocalMDL");
      },

      onRadioButtonSelect: function (oEvent) {
        var oIndex = oEvent.getSource().getSelectedIndex();
        if (oIndex == 1) {
          this.getView().byId("idPFDetailsform1").setVisible(true);
        } else {
          this.getView().byId("idPFDetailsform1").setVisible(false);
        }
        var text = oEvent.getSource().getSelectedButton().getText();
        this.getView().getModel("PfLocalMDL").setProperty("/ApplicantType", text);
      },

      onPressDownload: function (oEvent) {
        this.path = oEvent.getSource().getBindingContext("oClaimHistoryModel").getPath();

        var RequestId = this.getView().getModel("oClaimHistoryModel").getProperty(this.path + "/RequestId");
        var pernr = RequestId.substring(16, 23);
        var sServiceURL = this.getView().getModel("PFoData").sServiceUrl;
        var URI = sServiceURL + "/UP_PFG_ATTACHSet(Pernr='" + pernr + "',ReqId='" + RequestId + "',FileName='SANCTION_LETTER.PDF')/$value";
        window.open(URI);
      },

      getPensionDetails: function (pernr, otherPernr) {
        var reqId = "";
        this.getView().getModel("PFoData").read("/emp_detailsSet(Pernr='" + pernr + "',RequestId='" + reqId + "',OtherPernr='" + otherPernr + "')", {
          urlParameters: {
            $expand: "headertolwp,pg_loan_asso",
          },
          success: function (oData, response) {
            if (!oData.Flag1) {
              oData.Flag1 = false;
            }
            if (!oData.Flag2) {
              oData.Flag2 = false;
            }
            if (!oData.Flag3) {
              oData.Flag3 = false;
            }
            if (!oData.Flag4) {
              oData.Flag4 = false;
            }
            if (!oData.ResignDate) {
              oData.ResignDate = null;
            }
            var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
              pattern: "dd.MM.YYYY"
            });
            var date = oDateTimeInstance.format(new Date());
            var rdate = this.getView().getModel("oGlobalModel").getProperty("/RetirementDate");
            PfLocalMDL = new JSONModel(oData);
            this.getView().setModel(PfLocalMDL, "PfLocalMDL");
            PfLocalMDL.setDefaultBindingMode("TwoWay");
            this.getView().byId("idAppDate").setText("Date:" + date);
            this.getView().getModel("PfLocalMDL").setProperty("/Cadre", oData.ScaleDesig + "(" + oData.Cadre + ")");
            this.getView().byId("idBranch").setText("Branch:" + oData.BranchText + "(" + oData.DepBranchOffice + ")");
            this.getView().getModel("PfLocalMDL").setProperty("/Pernr", Number(oData.Pernr).toString());
            this.getView().getModel("PfLocalMDL").setProperty("/PanNo", oData.PanNo);
            if (oData.ResignDate) {
              this.getView().byId("idSub1").setVisible(true);
              // this.getView().byId("idResignForm").setVisible(false);
              this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
              this.getView().byId("idPrevious").setVisible(true);
              this.getView().byId("idNext").setVisible(true);
            }
            this.RequestId = oData.RequestId;
            if (oData.pg_loan_asso.results.length > 0) {
              this.getView().getModel("oLoansModel").setData(oData.pg_loan_asso);
            }
            if (oData.headertolwp.results.length > 0) {
              this.getView().getModel("oLOPModel").setData(oData.headertolwp);
            }
            var oFilter = [];
            var filter = new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, oData.Pernr)
            oFilter.push(filter);

            this.getView().getModel("PFoData").read("/emp_detailsSet", {
              filters: oFilter,
              success: function (oData, response) {
                var oClaimHistoryModel = new sap.ui.model.json.JSONModel(oData.results);
                this.getView().setModel(oClaimHistoryModel, "oClaimHistoryModel");
              }.bind(this),
              error: function (oError, response) {

              }
            });
            //var AttachModel = new sap.ui.model.json.JSONModel([]);
            //this.getView().byId("UploadCollection").setModel(AttachModel);
            //this.getView().setModel(AttachModel, "AttachModel");

            this.getView().getModel("PFoData").read("/UP_PFG_ATTACHSet", {
              filters: oFilter,
              success: function (oData, response) {
                this.getView().getModel("AttachModel").setData(oData.results);
              }.bind(this),
              error: function (oError, response) {
              }
            });
          }.bind(this),
          error: function (oError, response) {
            var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var sMessage = JSON.parse(oError.responseText).error.message.value;
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          }.bind(this)
        });

      },

      //Loans/Advances item
      _EmptyModel: function (oEvt) {
        return [
          {
            "LoansAdvAg": '',
            "Comments": '',
            "Branch": '',
            "PresentBal": '',
            "Account": ''
          }
        ]
      },

      //initial loading of line items
      _onInitAppData: function (oEvt) {
        var aTabData = this._EmptyModel(),
          oLoansModel = new JSONModel();

        oLoansModel.setData(aTabData);

        this.getView().byId("idLoansTable").setModel(oLoansModel, 'oLoansModel');
      },

      //Add button - Loans/Advance Table
      _onAddTabRow: function (oEvt) {
        var aData = this._EmptyModel(), arrFiltered = [],
          arrData = this.getView().byId("idLoansTable").getModel('oLoansModel').getData(),
          oItemsModel = new JSONModel(), sMessage;

        arrFiltered = arrData.filter(function (val, indx, ares) {
          return val.Account == '';
        })

        if (arrFiltered.length) {
          sMessage = "Please enter the Empty Row to add new Row!";
          MessageBox.warning(sMessage);
        } else {
          arrData.push(aData[0]);
        }

        oItemsModel.setData(arrData);
        this.getView().byId("idLoansTable").setModel(oItemsModel, 'oLoansModel');

      },

      //Delete button - Loans/Advance table
      _onDeleteTabrow: function (oEvt) {
        var arrData = [], arrSelectedPaths = [],
          oModel = new JSONModel(), index, indx, arrDeleteRecs = [], arrFilteredData = [];

        //calculate index of deleted row
        arrSelectedPaths = this.getView().byId("idLoansTable").getSelectedContextPaths();
        arrData = this.getView().byId("idLoansTable").getModel('oLoansModel').getData();

        //removing the row
        for (index = 0; index < arrSelectedPaths.length; index++) {
          arrFilteredData = arrData.filter(function (val, ind, res) {
            return ind == parseInt(arrSelectedPaths[index].slice(1));
          });
          arrDeleteRecs.push(arrFilteredData[0]);
        }
        for (indx = 0; indx < arrDeleteRecs.length; indx++) {
          arrData = arrData.filter(function (val, ind, res) {
            return val.Account !== arrDeleteRecs[indx].Account;
          });
        }
        oModel.setData(arrData);
        this.getView().byId("idLoansTable").setModel(oModel, 'oLoansModel');
      },

      //Change Loan Type
      onActionType: function (oEvt) {
        var sLoanType = oEvt.getParameters().newValue,
          Path = oEvt.getSource().getBindingContext("oLoansModel").getPath(),
          spath = Path.split("/")[1];
        if (sLoanType) {
          oEvt.getSource().setValueState();
        }
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Comments", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Branch", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/PresentBal", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Account", '');

        if (sLoanType == "OTHERS IF ANY") {
          this.getView().byId("Desc").setVisible(true); //showing comments column in case of Other's selection
          this.getView().byId("idLoansTable").getItems()[Number(spath)].getCells()[1].setEditable(true); //enable comment's field
        }

      },

      //Branch F4 Help
      handleBranchSet: function (oEvent) {
        var Path = oEvent.getSource().getBindingContext("oLoansModel").getPath();
        this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
        this.aKeys = ["Zbbranch"];
        this.aDescr = ["ZbranchText"];
        var oValueHelpDialog = new ValueHelpDialog({
          basicSearchText: "",
          title: "Select branch",
          supportMultiselect: false,
          supportRanges: false,
          supportRangesOnly: false,
          key: this.aKeys[0],
          descriptionKey: this.aDescr[0],
          stretch: sap.ui.Device.system.phone,
          ok: function (oControlEvent) {
            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
            that.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Branch", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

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
            label: "Branch Type",
            template: "Zbbranch"
          }, {
            label: "Branch Name",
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
                var oFilter1 = new sap.ui.model.Filter("ZbranchText", "Contains", (event.getSource().getValue().toUpperCase()));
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
       onAfterRendering: function () {

    var that = this;

   $(document).off("click.uploadDelete").on(
    "click.uploadDelete",
    "[id$='deleteButton']",
    function () {

        console.log("Delete Button Clicked");

        var aAttachments =
            that.getView().getModel("AttachModel").getData() || [];

        console.log("Before Delete", aAttachments);

        if (aAttachments.length > 0) {

            aAttachments.pop();

            that.getView().getModel("AttachModel")
                .setData(aAttachments);

            that.getView().getModel("AttachModel")
                .refresh(true);

            console.log("After Delete", aAttachments);

        }

    }
);

    this.getView().byId("idDob").setMaxDate(new Date());
    this.getView().byId("idDeath").setMaxDate(new Date());

    this.getView().byId("idFull").setVisible(true);
    this.getView().byId("idExitFull").setVisible(false);

    if (sap.ushell) {
        var fnGetuser = sap.ushell.Container
            .getService("UserInfo")
            .getUser()
            .getId();

        var pernr = fnGetuser.substring(2, 7);
    } else {
       // var pernr = "19684";
    }

    // For Testing
     // var pernr = "19684";

    for (var i = 1; i < 5; i++) {
        var id = "idSub" + i;
        this.getView().byId(id).setVisible(false);
    }

    this.getView().byId("idSubmit").setVisible(false);
    this.getView().byId("idSave").setVisible(false);
    this.getView().byId("idCancel").setVisible(false);

    this.getView().byId("idSub1").setVisible(true);

    this.getView()
        .byId("idGratuitySection")
        .setSelectedSubSection("idSub1");

    this.getView().byId("idPrevious").setVisible(false); 
    this.getView().byId("idNext").setVisible(true);

    var otherPernr = "";
    this.getPensionDetails(pernr, otherPernr);
},
      // onAfterRendering: function () {
      //   this.getView().byId("idDob").setMaxDate(new Date());
      //   this.getView().byId("idDeath").setMaxDate(new Date());
      //   this.getView().byId("idFull").setVisible(true);
      //   this.getView().byId("idExitFull").setVisible(false);
      //   if (sap.ushell) {
      //     var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
      //     var pernr = fnGetuser.substring(2, 7);
      //   }
      //   else {
      //     var pernr = "21399";
      //   }
      //    var pernr = "21399";
      //   for (var i = 1; i < 5; i++) {
      //     var id = "idSub" + i;
      //     this.getView().byId(id).setVisible(false);
      //   }

      //   this.getView().byId("idSubmit").setVisible(false);
      //   this.getView().byId("idSave").setVisible(false);
      //   this.getView().byId("idCancel").setVisible(false);
      //   // this.getView().byId("idPreview").setVisible(false);

      //   this.getView().byId("idSub1").setVisible(true);
      //   // this.getView().byId("idResignForm").setVisible(false);
      //   this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
      //   this.getView().byId("idPrevious").setVisible(false);
      //   this.getView().byId("idNext").setVisible(true);


      //   var otherPernr = "";
      //   this.getPensionDetails(pernr, otherPernr);
      // },
      

      onPressSelfUser: function () {
        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          var pernr = fnGetuser.substring(2, 7);
        }
        else {
          var pernr = "10331";
        }
        var otherPernr = "";
        this.getPensionDetails(pernr, otherPernr);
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

      handleClose: function () {
        var sLayout = "OneColumn";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },
      onPressNext: function () {
        var sub = this.getView().byId("idGratuitySection").getSelectedSubSection();
        this.getView().byId(sub).setVisible(false);
        var num = Number(sub.substring(5, 6)) + 1;
        if (num === 2) {
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(true);
          var id = "idSub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView().byId("idGratuitySection").setSelectedSubSection(id);
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
          // this.getView().byId("idPreview").setVisible(false);
        }
        if (num === 4) {
          this.getView().byId("idNext").setVisible(false);
          this.getView().byId("idSubmit").setVisible(true);
          this.getView().byId("idSave").setVisible(true);
          this.getView().byId("idCancel").setVisible(true);
          // this.getView().byId("idPreview").setVisible(true);
          var id = "idSub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView().byId("idGratuitySection").setSelectedSubSection(id);
        } else {
          var id = "idSub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView().byId("idGratuitySection").setSelectedSubSection(id);
          this.getView().byId("idNext").setVisible(true);
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
          // this.getView().byId("idPreview").setVisible(false);
        }
      },
      onPressPrevious: function () {
        this.getView().byId("idNext").setVisible(true);
        this.getView().byId("idSubmit").setVisible(false);
        this.getView().byId("idSave").setVisible(false);
        this.getView().byId("idCancel").setVisible(false);
        // this.getView().byId("idPreview").setVisible(false);
        var sub = this.getView().byId("idGratuitySection").getSelectedSubSection();
        this.getView().byId(sub).setVisible(false);
        var num = Number(sub.substring(5, 6)) - 1;
        if (num === 1) {
          this.getView().byId("idPrevious").setVisible(false);
          var id = "idSub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView().byId("idGratuitySection").setSelectedSubSection(id);
        } else {
          var id = "idSub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView().byId("idGratuitySection").setSelectedSubSection(id);
          this.getView().byId("idPrevious").setVisible(true);
        }
      },
     submitAttachments: function () {

    var attachments =
        this.getView().getModel("AttachModel").getData() || [];

    console.log("Files going for upload :", attachments);
    console.log("Count :", attachments.length);

    if (attachments.length === 0) {
        return;
    }

    var oDataModel = this.getView().getModel("PFoData");

    for (var i = 0; i < attachments.length; i++) {

        attachments[i].ApproverLevel = "R";

        this.slug =
            this.RequestId + "|" +
            attachments[i].Pernr + "|" +
            attachments[i].FileName + "|" +
            this.Type + "|" +
            "R";

        var e = {
            "x-csrf-token": oDataModel.getSecurityToken(),
            slug: this.slug
        };

        jQuery.ajax({
            type: "POST",
            url: oDataModel.sServiceUrl + "/UP_PFG_ATTACHSet",
            headers: e,
            cache: false,
            contentType: false,
            processData: false,
            data: attachments[i],
            async: true
        });
    }
},
//     submitAttachments: function () {

//     var oUploadCollection = this.byId("UploadCollection");

//     console.log("Upload Collection Items", oUploadCollection.getItems());
//     console.log("AttachModel Data", this.getView().getModel("AttachModel").getData());

//     var attachments = this.getView().getModel("AttachModel").getData() || [];

//     // Keep only files still shown in UploadCollection model
//     var aCurrentFiles = oUploadCollection.getModel().getData();

//     attachments = attachments.filter(function (oFile) {

//         return aCurrentFiles.some(function (oCurrentFile) {
//             return oCurrentFile.FileName === oFile.FileName;
//         });

//     });

//     this.getView().getModel("AttachModel").setData(attachments);

//     console.log("Final Files To Upload", attachments);

//     // Existing upload code
// },

      // submitAttachments: function () {
      //   var attachments = this.getView().byId("UploadCollection").getModel().getData();
      //   // var Uploaddata = this.getView().byId("UploadCollection").getItems();
      //   var oDataModel = this.getView().getModel("PFoData");
      //   if (attachments.length > 0) {
      //     // for (var i = 0; i < attachData.length; i++) {
      //     //   var obj = attachData[i];
      //     //   obj.childarray = [];
      //     //   for (var j = 0; j < Uploaddata.length; j++) {
      //     //     var obj1 = Uploaddata[j];
      //     //     if (obj.FileName === obj1.getFileName()) {
      //     //       obj.childarray.push(obj1);
      //     //       obj.ApproverLevel = "0";
      //     //       attachments.push(obj);
      //     //     }
      //     //   }
      //     // }
      //     for (var i in attachments) {
      //       attachments[i].ApproverLevel = "R";
      //       this.slug = this.RequestId + "|" + attachments[i].Pernr + "|" + attachments[i].FileName + "|" + this.Type + "|" +  "R";
      //       var e = {
      //         "x-csrf-token": oDataModel.getSecurityToken(),
      //         slug: this.slug
      //       }
      //       jQuery.ajax({
      //         type: "POST",
      //         url: oDataModel.sServiceUrl + "/UP_PFG_ATTACHSet",
      //         headers: e,
      //         cache: false,
      //         contentType: false,
      //         processData: false,
      //         data: attachments[i],
      //         async: true,
      //         success: function (oData, response) {
      //           var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;

      //           var pernr = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");
      //           var oFilter = [];
      //           var filter = new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, pernr)
      //           oFilter.push(filter);
      //           this.getView().getModel("PFoData").read("/emp_detailsSet", {
      //             filters: oFilter,
      //             success: function (oData, response) {
      //               var oClaimHistoryModel = new sap.ui.model.json.JSONModel(oData.results);
      //               this.getView().setModel(oClaimHistoryModel, "oClaimHistoryModel");
      //             }.bind(this),
      //             error: function (oError, response) {

      //             }
      //           });
      //           // this.refreshData();

      //         }.bind(this),
      //         error: function (error, response) {
      //           var error = error;
      //         }
      //       })
      //     }
      //   }
      // },
   onChange: function (oEvent) {

    console.log("onChange Fired");

    var oFile = oEvent.getParameter("files")[0];

    if (!oFile) {
        return;
    }

    var pernr = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");

    var oDateTimeInstance =
        sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "yyyyMMddHHmmss"
        });

    var RequestId =
        "PF" + pernr + oDateTimeInstance.format(new Date());

    oFile.Pernr = pernr;
    oFile.ReqId = RequestId;
    oFile.CreateDate = oFile.lastModifiedDate;
    oFile.FileName = oFile.name;
    oFile.Size = oFile.size;
    oFile.MimeType = oFile.type;
    oFile.AppName = oFile.name;
    oFile.Value = this.oUser;

    var oAttachModel = this.getView().getModel("AttachModel");
    var aAttachments = oAttachModel.getData() || [];

    // Duplicate check
    var bExists = aAttachments.some(function (oItem) {
        return (
            (oItem.FileName || oItem.name) === oFile.name &&
            oItem.Size === oFile.size
        );
    });

    if (!bExists) {
        aAttachments.push(oFile);

        oAttachModel.setData(aAttachments);
        oAttachModel.refresh(true);
    }

    console.log("AttachModel Data :", aAttachments);
    console.log("AttachModel Count :", aAttachments.length);
},

   

      onFileDeleted: function (oEvent) {
        this.deleteItemById(oEvent.getParameter("documentId"));
      },

      onStartUpload: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        if (cFiles > 0) {
          oUploadCollection.upload();
        }
      },

      onBeforeUploadStarts: function (oEvent) {
        var oSlug = new UploadCollectionParameter({
          name: "slug",
          value: oEvent.getParameter("fileName")
        });
        oEvent.getParameters().addHeaderParameter(oSlug);
      },

      onUploadComplete: function (oEvent) {
        var FileName = oEvent.getParameter("files")[0].fileName;
        var oUploadCollection = this.getView().byId("UploadCollection");
        for (var i = 0; i < oUploadCollection.getItems().length; i++) {
          if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
            break;
          }
        }
      },

      onSelectChange: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.setShowSeparators(oEvent.getParameters().selectedItem.getProperty("key"));
      },

      onLoanBalanceChange: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
          var sMessage = "Enter a numeric Value";
          sap.m.MessageBox.error(
            sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : ""
          });
          oEvent.getSource().setValue(" ");
          oEvent.getSource().setValueState("Error");
        } else {
          oEvent.getSource().setValueState("None");
        }
        oEvent.getSource().setValue(parseFloat(value).toFixed(2).toString());
      },

      onBillBalanceChange: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
          var sMessage = "Enter a numeric Value";
          sap.m.MessageBox.error(
            sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : ""
          });
          oEvent.getSource().setValueState("Error");
        } else {
          oEvent.getSource().setValueState("None");
        }
        oEvent.getSource().setValue(parseFloat(value).toFixed(2).toString());

      },
      refreshData: function () {
        this.getView().byId("idLoansTable").getModel("oLoansModel").setData([]);
        that.getView().getModel("LOPModel").setData([]);
        that.getView().getModel("AttachModel").setData([]);
    that.getView().getModel("AttachModel").refresh(true);
    that.getView().byId("UploadCollection").removeAllItems();
        that.getView().byId("idComboExit").setSelectedKey("");
        for (var i = 1; i < 5; i++) {
          var id = "idSub" + i;
          that.getView().byId(id).setVisible(false);
        }
        that.getView().byId("idSubmit").setVisible(false);
        that.getView().byId("idSave").setVisible(false);
        that.getView().byId("idCancel").setVisible(false);
        // this.getView().byId("idPreview").setVisible(false);
        that.getView().byId("idSub1").setVisible(true);
        that.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
        that.getView().byId("idPrevious").setVisible(false);
        that.getView().byId("idNext").setVisible(true);
        //that.getView().getModel("AttachmentModel").setData([]);
        that.getView().byId("UploadCollection").removeAllItems();
      },

      validateAttachments: function () {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var length = oUploadCollection.getItems().length;
        if (length < 1) {
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
          var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
          var sMessage = "Please attach all the required documents to submit the request"
          MessageBox.error(
            sMessage,
            {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
          return false;
        }
        return true;
      },

      onPressSave: function () {
        if (this.validateLoans() &&
          this.validateLOP()) {
          this.Type = 'D'
          this.onCreateRequest();
        }
      },

      onPressSubmit: function () {
        this.Type = 'S'
        if (this.validateForm()) {
          this.onCreateRequest();
        };
      },
      validateData: function () {
        var flag = false;
        var oIndex = this.getView().byId("idRG").getSelectedIndex();
        if (oIndex == 1) {
          var mandFields;
          mandFields = ["idNameApp", "idDob", "idRCombo", "idDeath"];
          mandFields.every(function (item) {
            if (that.getView().byId(item).getValue() == null ||
              that.getView().byId(item).getValue() == "") {
              that.getView().byId(item).setValueState("Error");
              var sMessage = "Please enter all the mandatory fields to submit the request";
              var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                .length;
              sap.m.MessageBox.error(sMessage, {
                styleClass: bCompact ? "sapUiSizeCompact" : "",
              });
              flag = true;
              return false;
            }
          });
          if (!flag) {
            return true;
          }
        } else {
          return true;
        }
      },
      validateForm: function () {
        if (this.validateLoans() &&
          this.validateLOP() &&
          this.validateData()) {
          if (!this.getView().byId("idFlag1").getSelected()) {
            this.getView().byId("idFlag1").setValueState("Error");
            var sMessage = "Please Select declaration checkbox to submit the request";
            sap.m.MessageBox.error(sMessage);
            return false;
          } else {
            return true;
          }
        }
      },
      onChangedeclaration: function () {
        if (!this.getView().byId("idFlag1").getSelected()) {
          this.getView().byId("idFlag1").setValueState("None");
        } else {
          this.getView().byId("idFlag1").setValueState("None");
        }
      },
      onchangeFlag2: function () {
        if (!this.getView().byId("idFlag2").getSelected()) {
          this.getView().byId("idFlag2").setValueState("None");
        } else {
          this.getView().byId("idFlag2").setValueState("None");
        }
      },
      onChangeInput: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },
      validateLoans: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        // var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var items = this.getView().byId("idLoansTable").getItems();
        var flag = false;
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("oLoansModel").getObject();
            [obj.LoansAdvAg, obj.Branch, obj.PresentBal, obj.Account].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.LoansAdvAg:
                    items[i].getCells()[0].setValueState("Error")
                    var sMessage = "Please Select the type of Loan/Advance"
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    // break;
                    flag = true;
                    return false;
                  case obj.Branch:
                    items[i].getCells()[1].setValueState("Error")
                    var sMessage = "Please Select the Branch";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;

                  case obj.PresentBal:
                    items[i].getCells()[2].setValueState("Error")
                    var sMessage = "Please Enter the Present balance amount";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.Account:
                    items[i].getCells()[3].setValueState("Error")
                    var sMessage = "Please Enter the Account No.";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                }
              } else {
                return true;
              }
            });
            if (!flag) {
              return true;
            }

          }
        } else {
          return true;
        }
      },
      validateLOP: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        // var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var flag = false;
        var items = this.getView().byId("idLOPTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("LOPModel").getObject();
            [obj.Type, obj.Begda, obj.Endda].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.Type:
                    items[i].getCells()[0].setValueState("Error")
                    var sMessage = "Please Select the type(LWP/Suspension)"
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    // break;
                    flag = true;
                    return false;
                  case obj.Begda:
                    items[i].getCells()[1].setValueState("Error")
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.Endda:
                    items[i].getCells()[2].setValueState("Error")
                    var sMessage = "Please Enter the End date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                }
              } else {
                return true;
              }
            });
            if (!flag) {
              return true;
            }
          }
        } else {
          return true;
        }
      },
      onChangeInput: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },
      onPanChange: function (oEvent) {
        var input = oEvent.getSource();
        input.setValue(input.getValue().toUpperCase());
        var regex = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;
        if (input.getValue().toUpperCase()) {
          this.getView().byId("idPan").setValueState("None");
          return true;
        }
        else {
          this.getView().byId("idPan").setValueState("Error");
          this.getView().byId("idPan").setValueStateText("Enter Valid PAN Number");
          return false;
        }

      },
      onPressPreview: function () {
        this.Type = 'P'
        this.onCreateRequest();

      },
      onCreateRequest: function () {
        var aItemData = [];

        var SubModel = this.getView().getModel("PfLocalMDL");
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);

        jModel.oData.RequestType = this.Type;

        var pernr = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");
        jModel.oData.Pernr = pernr;

        if (!this.RequestId) {
          var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "yyyyMMddHHmmss"
          });
          this.RequestId = "PF" + oDateTimeInstance.format(new Date()) + pernr;
        }
        jModel.oData.RequestId = this.RequestId;
        jModel.oData.Dos = new Date(jModel.oData.Dos);
        jModel.oData.ResignDate = new Date(jModel.oData.ResignDate);
        jModel.oData.ApplicantType = this.getView().byId("idRG").getSelectedButton().getText();

        var date = SubModel.getProperty("/ResignDate");
        // jModel.oData.ResignDate = date.substring(6, 10) + date.substring(3, 5) + date.substring(0, 2);
        jModel.oData.RequestType = this.Type;
        //Item Data
        aItemData = this.getView().byId("idLoansTable").getModel("oLoansModel").getData();
        jModel.oData.pg_loan_asso = aItemData;

        var jModel1 = new sap.ui.model.json.JSONModel();
        var sData1 = this.getView().getModel("LOPModel").getJSON();
        jModel1.setJSON(sData1);
        jModel.oData.headertolwp = jModel1.oData;
        for (let i = 0; i < jModel.oData.headertolwp.length; i++) {
          jModel.oData.headertolwp[i].Begda = this.dateForSap(jModel.oData.headertolwp[i].Begda);
          jModel.oData.headertolwp[i].Endda = this.dateForSap(jModel.oData.headertolwp[i].Endda);
        }

        var oIndex = this.getView().byId("idRG").getSelectedIndex();
        if (oIndex == 1) {
          jModel.oData.ApplicantDob = this.dateForSap(this.getView().byId("idDob").getDateValue());
          jModel.oData.DeathDate = this.dateForSap(this.getView().byId("idDeath").getDateValue());
        }
        var busy = new sap.m.BusyDialog();
        busy.open();
        this.getView().getModel("PFoData").create("/emp_detailsSet", jModel.oData, {
         success: function (odata, response) {

    busy.close();

    var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;

    // Upload attachments BEFORE clearing models
    if (this.Type !== "P") {
        this.submitAttachments();
    }

    if (this.Type === "S") {

        this.refreshData();

        var oFilter = [];
        var filter = new sap.ui.model.Filter(
            "Pernr",
            sap.ui.model.FilterOperator.EQ,
            odata.Pernr
        );

        oFilter.push(filter);

        this.getView().getModel("PFoData").read("/emp_detailsSet", {
            filters: oFilter,

            success: function (oData, response) {

                var oClaimHistoryModel =
                    new sap.ui.model.json.JSONModel(oData.results);

                this.getView().setModel(
                    oClaimHistoryModel,
                    "oClaimHistoryModel"
                );

            }.bind(this),

            error: function (oError, response) {

            }
        });

        sap.m.MessageBox.success(
            "PF/Gratuity Application with id " +
            this.RequestId +
            " has been successfully submitted",
            {
                styleClass: bCompact
                    ? "sapUiSizeCompact"
                    : ""
            }
        );

    } else if (this.Type === "D") {

        sap.m.MessageBox.success(
            "All the information you have entered has been successfully saved",
            {
                styleClass: bCompact
                    ? "sapUiSizeCompact"
                    : ""
            }
        );
    }

    if (this.Type === "P") {

        var opdfViewer = new sap.m.PDFViewer();

        var sServiceURL =
            this.getView().getModel("PFoData").sServiceUrl;

        var sSource =
            sServiceURL +
            "/AttachmentSet(Pernr='',RequestId='" +
            this.RequestId +
            "')/$value";

        opdfViewer.setSource(sSource);
        opdfViewer.setTitle("Pension Application");
        opdfViewer.open();
    }

}.bind(this),
          error: function (oError) {
            busy.close()
            var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var sMessage = JSON.parse(oError.responseText).error.message.value;
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });

          }.bind(this)
        })
      },
      dateForSap: function (inDate) {
        var tdDt = new Date(inDate);
        var h = tdDt.getUTCHours();
        var min = tdDt.getUTCMinutes() + 1;
        var sec = tdDt.getUTCSeconds() + 1;
        var uDtYyyy = '';
        var year = '';
        var mth = '';
        var day = '';
        var month = '';
        var fDay = '';
        year = tdDt.getFullYear();
        mth = tdDt.getMonth();
        day = tdDt.getDate();

        if (mth < 10) {
          month = (+(mth) + 1);
          if (month < 10) {
            month = "0" + month;
          }
        } else
          month = "" + (+(mth) + 1);
        if (day < 10)
          fDay = '0' + day;
        else
          fDay = "" + day;
        uDtYyyy = year + "-" + month + "-" + fDay;

        var outDate = uDtYyyy + "T" + h + ":" + min + ":" + sec;
        return outDate;
      },

      onPressCancel: function () {
        this.refreshData();
      },
      onAddLOPItem: function (oEvent) {
        var Model = this.getView().getModel("LOPModel").getData();
        if (Model === undefined) {
          this.getView().getModel("LOPModel").setData([]);
        }
        Model.push({
          Type: "",
          Begda: null,
          Endda: null,
          NoDays: ""
        });
        this.getView().getModel("LOPModel").setData(Model);
        if (Model.length === 15) {
          this.getView().byId("idLOPAdd").setEnabled(false);
        }
      },

      onDeleteLOPItem: function (oEvent) {
        var selectedItem = this.getView()
          .byId("idLOPTable")
          .getSelectedItem()
          .getBindingContext("LOPModel")
          .getPath()
          .split("/")[1];
        var oModel = this.getView().getModel("LOPModel");

        var oData = oModel.getData();
        oData.splice(selectedItem, 1);
        for (var i = 0; i < oData.length; i++) {
          oData[i].SrNo = i + 1;
        }
        this.getView().getModel("LOPModel").setData(oData);
        this.getView().byId("idLOPTable").getSelectedItem().setSelected(false);
      },
      onChangeSection: function (oEvent) {
        var oSectionTitle = oEvent.getParameters().section.getTitle();
        if (oSectionTitle == "Claim History") {
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idNext").setVisible(false);
          this.getView().byId("idPrevious").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
        } else {
          for (var i = 1; i < 5; i++) {
            var id = "idSub" + i;
            this.getView().byId(id).setVisible(false);
          }
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
          // this.getView().byId("idPreview").setVisible(false);
          this.getView().byId("idSub1").setVisible(true);
          this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(true);
        }
      },

      onChangedate: function (oEvent) {
        var startDate = oEvent.getSource().getBindingContext("LOPModel").getObject().Begda;
        var endDate = oEvent.getSource().getBindingContext("LOPModel").getObject().Endda;
        if ((endDate) && (startDate)) {
          if (endDate < startDate) {
            sap.m.MessageBox.show("End date should be greater than Start date");
            oEvent.getSource().setValueState("Error");
          } else {
            oEvent.getSource().setValueState("None");

            var date1 = new Date(startDate);
            var date2 = new Date(endDate);
            var oneDay = 1000 * 60 * 60 * 24;
            var diffInTime = date2.getTime() - date1.getTime();
            var diffInDays = Math.round(diffInTime / oneDay);
            if (isNaN(diffInDays) === true) {
              var noofdays = 0;
            } else {
              var noofdays = diffInDays + 1;
            }
            this.path = oEvent.getSource().getBindingContext("LOPModel").getPath();
            if (diffInDays.toString().includes("-") === true) {
              this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", noofdays.toString());
            } else {
              this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", noofdays.toString());
            }
          }
        }
      },
      
    });
  });
