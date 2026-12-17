sap.ui.define(
  [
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
    "zterminalreq/model/formatter",
  ],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (
    Controller,
    JSONModel,
    MessageBox,
    Dialog,
    Label,
    Text,
    Input,
    Button,
    MobileLibrary,
    UploadCollectionParameter,
    Filter,
    FilterOperator,
    formatter
  ) {
    "use strict";
    var that,
      PensionLocalMDL,
      PLocalMDL,
      pernr,
      excelContent = [],
      oPensionTypeModel,
      oGlobalModel,
      LOPModel,
      zcodeBranch,
      data,
      SuspModel;
    return Controller.extend("zterminalreq.controller.crsPension", {
      onInit: function () {
        that = this;
        var obj = {
          Attachments: [],
        };
        var AttachmentModel = new sap.ui.model.json.JSONModel(obj);
        this.getView().setModel(AttachmentModel, "AttachmentModel");

        PLocalMDL = new JSONModel([]);
        this.getView().setModel(PLocalMDL, "PLocalMDL");
        PLocalMDL.setDefaultBindingMode("TwoWay");
        PLocalMDL.setSizeLimit("10000");
        this.getView().getModel("PLocalMDL").setProperty("/fullScreen", true);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/DetailsVisible", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/MonthyrVisible", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/exitFullScreen", false);
        this.getView().getModel("PLocalMDL").setProperty("/onProbation", false);

        var oPensionTypeModel = new sap.ui.model.json.JSONModel({
          PensionTypes: [
            { PensionType: "" },

            {
              PensionType: "SuperAnnuation",
            },
            {
              PensionType: "VRS",
            },
            {
              PensionType: "Resignation",
            },
            {
              PensionType: "Compulsory Retirement Service",
            },
            {
              PensionType: "Provisional Pension",
            },

            {
              PensionType: "Compassionate Allowance",
            },
            {
              PensionType: "Ex-Gratia",
            },
            {
              PensionType: "Family Pension",
            },
            {
              "PensionType": "Deaseased Employee Pension"
            }
          ],
        });
        this.getView().setModel(oPensionTypeModel, "oPensionTypeModel");
        LOPModel = new JSONModel([]);
        this.getView().setModel(LOPModel, "LOPModel");
        LOPModel.setDefaultBindingMode("TwoWay");

        SuspModel = new JSONModel([]);
        this.getView().setModel(SuspModel, "SuspModel");
        LOPModel.setDefaultBindingMode("TwoWay");
        this.getOwnerComponent().getRouter().getRoute("crsPension").attachPatternMatched(this._onObjectMatched, this);
        ["idRelation", "idGender", "idPH", "idEmpStatus", "idFamMarStatus",
          "idBankEmployeeSelect", "idFamilyPensionerMinorSelect", "idAge", "idNomRelation", "idAddNomGender",
          "idAddNomPH", "idAddNomEmpStatus", "idAddFamMarStatus", "idAddNomBankEmployeeSelect",
          "idAddNomFamilyPensionerMinorSelect"].forEach(function (item, index) {
            that.getView().byId(item).attachBrowserEvent("keypress", function (e) {
              if (e.keyCode !== 13) {
                e.preventDefault();
              }
            });
          });
      },
      //Payload Attachment
      onAttachmentPress: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        // Header Token
        var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
          name: "x-csrf-token",
          value: "securityTokenFromModel",
        });
        oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

        //files with same name - not allowed
        var fileContent =
          oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
        var uploadedFileNam = fileContent.name;
        var UI_items = oEvent.getSource().getItems();
        for (var a = 0; a < UI_items.length; a++) {
          if (uploadedFileNam == UI_items[a].getFileName()) {
            var msg =
              "Files cannot be uploaded with same name. Please rename the file and try uploading again";
            MessageBox.success(msg, {
              title: "Information",
            });
            oEvent.getSource().removeItem(a);
            return;
          }
        }

        excelContent = [];
        if (
          window.File &&
          window.FileReader &&
          window.FileList &&
          window.Blob
        ) {
          this.handleFileSelect(oEvent);
        } else {
        }
      },
      handleFileSelect: function (evt) {
        var ftype1;
        var filedata = [];
        var j = 0;
        var files = evt.getParameters().files;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          var reader = new FileReader();
          var Linum = j;
          var fname = file.name;
          var ftype = file.type;
          if (ftype === "image/jpeg") {
            ftype1 = ".JPG";
          } else if (
            ftype ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ) {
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
              Fdata: base64,
            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var oModel = that.getView().getModel("AttachmentModel");
            var oModelData = oModel.getData();
            oModelData.push(xfdata);
          };
          if (FileReader.prototype.readAsBinaryString === undefined) {
            FileReader.prototype.readAsBinaryString = function (fileData) {
              var binary = "";
              var pt = this;
              var reader = new FileReader();
              reader.onload = function (readerEvt) {
                var bytes = new Uint8Array(reader.result);
                var length = bytes.byteLength;
                for (var i = 0; i < length; i++) {
                  binary += String.fromCharCode(bytes[i]);
                }
                pt.content = binary;
                $(pt).trigger("onload");
              };
              reader.readAsArrayBuffer(fileData);
              excelContent.push(filedata);
            };
          }
          reader.readAsBinaryString(file);
          j = j + 1;
        }
      },

      _onObjectMatched: function () {

        this.branch = "N";
        this.zone = "N";
        this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/PreviousVisible", true);
        for (var i = 2; i < 6; i++) {
          var id = "idPESub" + i;
          this.getView().byId("idPESub1").setVisible(true);
          this.getView().byId(id).setVisible(false);
        }
        this.getView().byId(id).setVisible(false);
        this.byId("idPensionSection").setSelectedSubSection("idPESub1");
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/DetailsVisible", true);
        this._fnData(); //Data driven fn call  


        if (this.getView().getModel("oGlobalModel").getData().PageName == "SuperAnnuation Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "VRS Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "CRS Pension Application") {
          that.getView().getModel("oGlobalModel").setProperty("/visible", true);
        } else {
          that.getView().getModel("oGlobalModel").setProperty("/visible", false);
        }
      },

      onChangeFraction: function (oEvent) {
        var numerator = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/PensionFraction");
        var denominator = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/FractionPension2");
        if (isNaN(numerator)) {
          this.getView().byId("idNumerator").setValueState("Error");
          var sMessage =
            "Please enter a valid number in the numerator";
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });

        } else {
          if (isNaN(denominator)) {
            this.getView().byId("idDenominator").setValueState("Error");
            var sMessage =
              "Please enter a valid number in the denominator";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
          } else {
            if ((numerator) && (denominator)) {
              if (Math.abs(numerator / denominator) > (1 / 3)) {
                this.getView().byId("idNumerator").setValueState("Error");
                this.getView().byId("idDenominator").setValueState("Error");
                var sMessage =
                  "Commuted pension can't exceed 1/3 rd of the total pension.";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
              } else {
                this.getView().byId("idNumerator").setValueState("None");
                this.getView().byId("idDenominator").setValueState("None");
              }
            }
          }

        }

      },

      validateFraction: function () {
        var numerator = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/PensionFraction");
        var denominator = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/FractionPension2");

        if (Math.abs(numerator / denominator) < 1) {
          if (Math.abs(numerator / denominator) > (1 / 3)) {
            var sMessage =
              "Commuted pension can't exceed 1/3 rd of the total pension.";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            return false;
          } else {
            return true;
          }
        } else {
          var sMessage =
            "Please enter the fraction of pension you would like to be commuted";
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          return false;
        }

      },
      onChangeAccount: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          oEvent.getSource().setValueState("Error");
          var sMessage =
            "Please enter a valid account number";
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });

        } else {
          oEvent.getSource().setValueState("None");
        }
      },

      onChangeInput: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },
      validateRequest: function () {
        // var mandFields = ["idPensionAccount", "idFamName", "idRelation", "idAge", "idGender", "idPH", "idEmpStatus", "idFamMarStatus", "idBankEmployeeSelect", "idFamilyPensionerMinorSelect"];
        var mandFields = ["idPensionAccount"];
        if (this.validateArray(mandFields) &&
          this.validateFraction() &&
          // this.validateAge() &&
          this.validateLOP() &&
          this.validateSusp() &&
          this.validateAttachment() &&
          this.validateDeclaration()
        ) {
          return true;
        } else {
          return false;
        };
      },
      validateAttachment: function () {
        data = this.getView().getModel("AttachModel").getData().DocumentTypes;
        var flag = false;
        for (var i in data) {
          switch (data[i].DocumentType) {
            case "Photograph of the Pensioner":
              if (!data[i].FileName) {
                var sMessage =
                  "Please upload Photograph of the Pensioner";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
                flag = true;
                return false;
              } else {
                break;
              }
            case "Photograph of the Pensioner with Spouse/Family Pensioner":
              if (!data[i].FileName) {
                var sMessage =
                  "Please upload Photograph of the Pensioner with Spouse/Family Pensioner";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
                flag = true;
                return false;
              }
              else {
                break;
              }

            case "Signature of Pensioner":
              if (!data[i].FileName) {
                var sMessage =
                  "Please upload Signature of the Pensioner";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
                flag = true;
                return false;
              }
              else {
                break;
              }
            // case "Additional Nominee Physically Handicapped":
            //   if (!data[i].FileName) {
            //     var sMessage =
            //       "Please upload Additional Nominee Physically Handicapped";
            //     var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            //       .length;
            //     sap.m.MessageBox.error(sMessage, {
            //       styleClass: bCompact ? "sapUiSizeCompact" : "",
            //     });
            //     flag = true;
            //     return false;
            //   }
            //   else {
            //     break;
            //   }
            // case "Signature of Family Pensioner":
            //   if (!data[i].FileName) {
            //     var sMessage =
            //       "Please upload signature of family Pensioner";
            //     var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            //       .length;
            //     sap.m.MessageBox.error(sMessage, {
            //       styleClass: bCompact ? "sapUiSizeCompact" : "",
            //     });
            //     flag = true;
            //     return false;
            //   }
            //   else {
            //     break;
            //   }
          }
        }
        if (flag) {
          return false;
        } else {
          return true;
        }
      },
      validateArray: function (array) {
        var flag = false;
        array.every(function (item) {
          if (that.getView().byId(item).getValue() == null ||
            that.getView().byId(item).getValue() == "") {
            that.getView().byId(item).setValueState("Error");
            var sMessage = "Please enter all mandatory fields to submit the request";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            flag = true;
            return false;
          }
          //////////Commented as mandatory is not required any more... for seconed page fields (16.03.2023)//////////
          // else {
          //   if (item === "idFamilyPensionerMinorSelect") {
          //     if (that.getView().byId(item).getValue() == "Yes") {
          //       var array = ["idFGname", "idFGAddress", "idFGRelation"];
          //       if (that.validateArray(array)) {
          //         return true;
          //       } else {
          //         return false;
          //       }
          //     }
          //   } 
          //   else if (item === "idBankEmployeeSelect") {
          //     if (that.getView().byId(item).getValue() == "Yes") {
          //       var array = ["idPFNo"];
          //       if (that.validateArray(array)) {
          //         return true;
          //       } else {
          //         return false;
          //       }
          //     }
          //   } 
          //   else {
          //     return true;
          //   }
          // }
        });
        if (!flag) {
          return true;
        }
      },
      validateDeclaration: function () {
        if (this.getView().byId("idDecCheckbox").getSelected()) {
          return true;
        } else {
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
            .length,
            sMessage =
              "Please select the declaration check box to proceed";
          this._MessageBox(sMessage, bCompact);
          this.getView().byId("idDecCheckbox").setValueState("Error");
          return false;
        }

      },
      onSelectCheckBox: function (oEvent) {
        if (oEvent.getSource().getSelected) {
          oEvent.getSource().setValueState("None");
        }
      },
      onChangePesnionAccount: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          this.getView().byId("ididPensionAccount").setValueState("Error");
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
            .length,
            sMessage =
              "Please Enter a valid  Account Number for which monthly Pension/commutation desired";
          this._MessageBox(sMessage, bCompact);
        } else {
          this.getView().byId("ididPensionAccount").setValueState("None");
        }
      },
      _MessageBox: function (pMessage, bCompact) {
        MessageBox.error(pMessage, {
          styleClass: bCompact ? "sapUiSizeCompact" : "",
        });
      },
      // Get details of other user
      onPressSwitchUser: function (oEvent) {
        MasterView.onPressSwitchUser(oEvent, this, "PLocalMDL");
      },

      getPensionDetails(pernr, otherPernr) {
        // get header details
        this.getView()
          .getModel()
          .read(
            "/HeaderSet(Pernr='" + pernr + "',OtherPernr='" + otherPernr + "')",
            {
              success: function (oData, response) {
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Name", oData.Name);
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Cadre", oData.Cadre);
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Dob", oData.Dob);
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Branch", oData.Branch);
                // zcodeBranch = oData.Branch.substring(13, 17);
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Zzone", oData.Zzone);
                this.getView()
                  .getModel("PLocalMDL")
                  .setProperty("/Pernr", Number(oData.Pernr).toString());
                var pernr = oData.Pernr;
                var oFilter = [];
                var filter = new sap.ui.model.Filter(
                  "Pernr",
                  sap.ui.model.FilterOperator.EQ,
                  pernr
                );
                oFilter.push(filter);
                this.getView()
                  .getModel()
                  .read("/PensionSet", {
                    filters: oFilter,
                    success: function (oData, response) {
                      var oHistoryModel = new sap.ui.model.json.JSONModel(
                        oData.results
                      );
                      this.getView().setModel(
                        oHistoryModel,
                        "oHistoryModel"
                      );
                    }.bind(this),
                    error: (this._fBackEndInvocationError)
                  });
                this.getView()
                  .getModel()
                  .read("/PensionSet(Pernr='" + pernr + "',RequestId='',PensionType='" + encodeURIComponent(localStorage.getItem('PensionType')) + "')", {
                    urlParameters: {
                      $expand: "PayDetails,Attachments,LopDates,SuspensionDate",
                    },
                    success: function (oData, response) {
                      PensionLocalMDL = new JSONModel(oData);
                      this.getView().setModel(PensionLocalMDL, "PensionLocalMDL");

                      PensionLocalMDL.setDefaultBindingMode("TwoWay");
                      this.getView().getModel("PensionLocalMDL").setProperty("/Pernr", Number(oData.Pernr).toString());

                      // this.getView().getModel("PensionLocalMDL").setProperty("/Shares1", 100);

                      if (!oData.PensionFraction) {
                        this.getView().getModel("PensionLocalMDL").setProperty("/PensionFraction", "");
                      }
                      if (!oData.FractionPension2) {
                        this.getView().getModel("PensionLocalMDL").setProperty("/FractionPension2", "");
                      }
                      if (oData.FamilyAge) {
                        this.getView().byId("idAge").setDateValue(oData.FamilyAge);
                      }
                      var oPayDetailsModel = new sap.ui.model.json.JSONModel(
                        oData.PayDetails.results
                      );
                      this.getView().setModel(
                        oPayDetailsModel,
                        "oPayDetailsModel"
                      );
                      oPayDetailsModel.setDefaultBindingMode("TwoWay");
                      var oModel = this.getView().getModel("AttachmentModel");
                      oModel.setData(oData.Attachments.results);
                      this.getView().getModel("LOPModel").setData(oData.LopDates.results);
                      this.getView().getModel("SuspModel").setData(oData.SuspensionDate.results);
                      if (oData.NomineeIsMinor === "Yes") {
                        this.getView().getModel("PLocalMDL").setProperty("/IsMinor", true);
                      }

                      if (oData.NomineeBomEmployee === "Yes") {
                        this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", true);
                      }

                      if (oData.FamilyBomEmployee === "Yes") {
                        this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", true);
                        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", true);
                      }
                      if (oData.FamilyIsMinor === "Yes") {
                        this.getView().getModel("PLocalMDL").setProperty("/ IsFamilyMinor", true);
                        this.getView().getModel("PLocalMDL").setProperty("/ AddIsFamilyMinor", true);
                      }
                      if (oData.ZempCategory.toUpperCase() === "SPECIALIST") {
                        this.getView().getModel("PLocalMDL").setProperty("/Edit", true);
                      } else {
                        this.getView().getModel("PLocalMDL").setProperty("/Edit", false);
                      }
                    }.bind(this),
                    // error: function (oError, response) {
                    //   var bCompact = !!this.getView()
                    //     .$()
                    //     .closest(".sapUiSizeCompact").length;
                    //   var sMessage = JSON.parse(oError.responseText).error
                    //     .message.value;
                    //   sap.m.MessageBox.error(sMessage, {
                    //     styleClass: bCompact ? "sapUiSizeCompact" : "",
                    //   });
                    // }.bind(this),
                    error: (this._fBackEndInvocationError)

                  });
              }.bind(this),
              // error: function (oError, response) {
              //   var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
              //     .length;
              //   var sMessage = JSON.parse(oError.responseText).error.message
              //     .value;
              //   sap.m.MessageBox.error(sMessage, {
              //     styleClass: bCompact ? "sapUiSizeCompact" : "",
              //   });
              // }.bind(this),
              error: (this._fBackEndInvocationError)

            }
          );

      },
      onChangeAge: function (oEvent) {
        var bValid = oEvent.getParameter("valid");
        if (!bValid) {
          sap.m.MessageBox.show("Enter a valid Date");
          oEvent.getSource().setValueState("Error");
          return;
        } else {
          oEvent.getSource().setValueState("None");
        }
      },
      validateAge: function () {
        var bValid = this.getView().byId("idAge").getParameter("valid");
        if (!bValid) {
          sap.m.MessageBox.show("Enter a valid Date of birth for Family Pensioner");
          this.getView().byId("idAge").setValueState("Error");
          return false;
        } else {
          this.getView().byId("idAge").setValueState("None");
          return true;
        }
      },
      onChangedate: function (oEvent) {
        var startDate = oEvent.getSource().getBindingContext("LOPModel").getObject().FromDate;
        var endDate = oEvent.getSource().getBindingContext("LOPModel").getObject().ToDate;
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

            this.getView().getModel("LOPModel").setProperty(this.path + "/NoOfDays", noofdays);

          }
        }
      },
      validateLOP: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        var flag = false;
        var items = this.getView().byId("idLOPTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("LOPModel").getObject();
            [obj.FromDate, obj.ToDate].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.FromDate:
                    items[i].getCells()[1].setValueState("Error")
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.ToDate:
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
      validateSusp: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        var flag = false;
        var items = this.getView().byId("idSuspTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("SuspModel").getObject();
            [obj.FromDate, obj.ToDate].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.FromDate:
                    items[i].getCells()[1].setValueState("Error")
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.ToDate:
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
      onChangeSuspdate: function (oEvent) {
        var startDate = oEvent.getSource().getBindingContext("SuspModel").getObject().FromDate;
        var endDate = oEvent.getSource().getBindingContext("SuspModel").getObject().ToDate;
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
            this.path = oEvent.getSource().getBindingContext("SuspModel").getPath();

            this.getView().getModel("SuspModel").setProperty(this.path + "/NoofDays", noofdays);

          }
        }
      },
      onPressCancel: function () {
        this.refreshData();
      },

      _fnData: function () {
        var date = new Date();
        this.getView().byId("idAge").setMaxDate(date);
        this.custattacharray = [];
        // let PenType =  this.getView().getModel("oGlobalModel").getProperty("/pensionType"),
        // PaName = this.getView().getModel("oGlobalModel").getProperty("/PageName");
        // if(PenType && PaName) {
        //   localStorage.setItem('PensionType', PenType); //Set value
        //   localStorage.setItem('PageName', PaName); //Set value
        // }

        // this.PensionType = localStorage.getItem('PensionType');  // Get saved string 
        this.getView().getModel("oGlobalModel").setProperty("/PageName", localStorage.getItem('PageName')); // (Changes 15.12.2023) localStorage is used to store the data incase the screen is refreshed temperarily
        this.branch = "N";
        this.zone = "N";
        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance(
          {
            pattern: "dd/MM/YYYY",
          }
        );
        var date = oDateTimeInstance.format(new Date());
        this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", false);
        this.getView().byId("idSubmit").setVisible(false);
        this.getView().byId("idSave").setVisible(false);
        this.getView().byId("idCancel").setVisible(false);
        // this.getView().byId("idPreview").setVisible(false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/ApplicationDate", date);
        this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
        this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/PreviousVisible", true);
        for (var i = 2; i < 6; i++) {
          var id = "idPESub" + i;
          this.getView().byId(id).setVisible(false);
        }
        this.getView().byId("idPESub1").setVisible(true);
        this.byId("idPensionSection").setSelectedSubSection("idPESub1");
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/DetailsVisible", true);


        if (this.getView().getModel("oGlobalModel").getData().PageName == "SuperAnnuation Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "VRS Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "CRS Pension Application") {
          that.getView().getModel("oGlobalModel").setProperty("/visible", true);
        } else {
          that.getView().getModel("oGlobalModel").setProperty("/visible", false);
        }
        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
          if (fnGetuser !== "DEFAULT_USER") {
            var pernr = fnGetuser.substring(2, 7);
             var pernr = "21399";
          }
          else {
            // var pernr = "25646";
            // var pernr = "19684";
            // var pernr = "17051";
            // var pernr = "30125"
            // var pernr = "16893";
            // var pernr = "25801";
           // var pernr = "21399";
          }
        }
        // else {
        // var pernr = "33343";
        // var pernr = "19684";

        // }
        // var pernr = "16893";
        // var pernr = "33343";
        // var pernr = "25801";
        // var pernr = "24134";

        var otherUser = "";
        this.getPensionDetails(pernr, otherUser);
        var AttachmentModel = new sap.ui.model.json.JSONModel([]);
        // this.image = this.getView().byId("image");
        var AttachModel = new sap.ui.model.json.JSONModel({
          DocumentTypes: [
            {
              DocumentType: "Photograph of the Pensioner",
              EnableDelete: false,
            },
            {
              DocumentType: "Photograph of the Pensioner with Spouse/Family Pensioner",
              EnableDelete: false,
            },
            {
              DocumentType: "Signature of Pensioner",
              EnableDelete: false,
            },
            {
              DocumentType: "Signature of Family Pensioner",
              EnableDelete: false,
            },
            {
              DocumentType: "Signature of Gauradian(if Family Pensioner is minor)",
              EnableDelete: false,
            },
            {
              DocumentType: "Photograph of Guardian(if Family Pensioner is minor)",
              EnableDelete: false,
            },
            {
              DocumentType: "Nominee Physically Handicapped",
              EnableDelete: false,
            },
            {
              DocumentType: "Additional Nominee Physically Handicapped",
              EnableDelete: false,
            },
            {
              DocumentType: "Others",
              EnableDelete: false,
            },
          ],
        });
        this.getView().setModel(AttachModel, "AttachModel");
      },

      //Error call fn
      _fBackEndInvocationError: function (oData, response) {
        sap.ui.core.BusyIndicator.hide();

        var sMsg;

        try {
          if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
            sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
          } else {
            sMsg = oData.responseText;
          }
        } catch (error) {
          sMsg = oData.responseText;

        }
        sap.m.MessageBox.error(sMsg);
      },

      onPressSelfUser: function () {
        if (sap.ushell) {
          var fnGetuser = sap.ushell.Container.getService("UserInfo")
            .getUser()
            .getId();
          var pernr = fnGetuser.substring(2, 7);
        } else {
         // var pernr = "25591";
        }
        var otherUser = "";

        this.getPensionDetails(pernr, otherUser);
      },

      onAddItem: function (oEvent) {
        var Model = this.getView().getModel("oPayDetailsModel").getData();
        Model.push({
          MonthYear: "",
          PresentDays: "",
          BasicPay: "",
          FixPersonalPay: "",
          ProfQualifiPay: "",
          SpecialPay: "",
          TempPayPostHeld: "",
          TempPayNoOfDays: "",
          TempPayAmount: "",
        });
        this.getView().getModel("oPayDetailsModel").setData(Model);
        if (Model.length === 15) {
          this.getView().byId("idAdd").setEnabled(false);
        }
      },

      onDeleteItem: function (oEvent) {
        var selectedItem = this.getView()
          .byId("idPayHistoryTable")
          .getSelectedItem()
          .getBindingContext("oPayDetailsModel")
          .getPath()
          .split("/")[1];
        var oModel = this.getView().getModel("oPayDetailsModel");
        var oData = oModel.getData();
        oData.splice(selectedItem, 1);
        this.getView().getModel("oPayDetailsModel").setData(oData);
        if (Model.length < 15) {
          this.getView().byId("idAdd").setEnabled(true);
        }
      },
      onAddLOPItem: function (oEvent) {
        var Model = this.getView().getModel("LOPModel").getData();
        var srno = Model.length + 1;
        Model.push({
          SrNo: srno,
          FromDate: null,
          ToDate: null,
          NoOfDays: "",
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
      onAddSuspItem: function (oEvent) {
        var Model = this.getView().getModel("SuspModel").getData();
        var srno = Model.length + 1;
        Model.push({
          SrNo: srno,
          FromDate: null,
          ToDate: null,
          NoofDays: "",
        });
        this.getView().getModel("SuspModel").setData(Model);
        if (Model.length === 15) {
          this.getView().byId("idSuspAdd").setEnabled(false);
        }
      },

      onDeleteSuspItem: function (oEvent) {
        var selectedItem = this.getView()
          .byId("idSuspTable")
          .getSelectedItem()
          .getBindingContext("SuspModel")
          .getPath()
          .split("/")[1];
        var oModel = this.getView().getModel("SuspModel");

        var oData = oModel.getData();
        oData.splice(selectedItem, 1);
        for (var i = 0; i < oData.length; i++) {
          oData[i].SrNo = i + 1;
        }
        this.getView().getModel("SuspModel").setData(oData);
      },

      handleFullScreen: function () {
        var sLayout = "MidColumnFullScreen";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().getModel("PLocalMDL").setProperty("/fullScreen", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/exitFullScreen", true);
      },

      handleExitFullScreen: function () {
        var sLayout = "TwoColumnsMidExpanded";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
        this.getView().getModel("PLocalMDL").setProperty("/fullScreen", true);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/exitFullScreen", false);
      },

      handleClose: function () {
        var sLayout = "OneColumn";
        this.getView().getModel("oGlobalModel").setProperty("/Layout", sLayout);
      },
      onChangeMinority: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView().getModel("PLocalMDL").setProperty("/IsMinor", true);
        } else {
          this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
        }
      },
      onChangeFamilyMinority: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", true);
          oEvent.getSource().setValueState("None");
        } else {
          this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
          oEvent.getSource().setValueState("None");
        }
      },
      onChangeAddFamilyMinority: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", true);
          oEvent.getSource().setValueState("None");
        } else {
          this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
          oEvent.getSource().setValueState("None");
        }
      },
      onChangeBankEmployee: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", true);
          oEvent.getSource().setValueState("None");
        } else {
          this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
          oEvent.getSource().setValueState("None");
        }
      },
      onChangeAddBankEmployee: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", true);
          oEvent.getSource().setValueState("None");
        } else {
          this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
          oEvent.getSource().setValueState("None");
        }
      },
      onChangeNomineeEmployee: function (oEvent) {
        if (oEvent.getSource().getSelectedKey() === "Yes") {
          this.getView()
            .getModel("PLocalMDL")
            .setProperty("/IfNomineeBankEmployee", true);
        } else {
          this.getView()
            .getModel("LocalMDL")
            .setProperty("/IfNomineeBankEmployee", false);
        }
      },
      onPressNext: function () {
        var sub = this.getView()
          .byId("idPensionSection")
          .getSelectedSubSection();
        this.getView().byId(sub).setVisible(false);
        var num = Number(sub.substring(7, 8)) + 1;
        if (num === 2) {
          this.getView()
            .getModel("PLocalMDL")
            .setProperty("/PreviousVisible", true);
          var id = "idPESub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView()
            .byId("idPensionSection")
            .setSelectedSubSection(id);
          this.getView()
            .getModel("PLocalMDL")
            .setProperty("/NextVisible", true);
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
          // this.getView().byId("idPreview").setVisible(false);
        }
        if (num === 5) {
          this.getView()
            .getModel("PLocalMDL")
            .setProperty("/NextVisible", false);
          this.getView().byId("idSubmit").setVisible(true);
          this.getView().byId("idSave").setVisible(true);
          this.getView().byId("idCancel").setVisible(true);
          // this.getView().byId("idPreview").setVisible(true);
          var id = "idPESub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView()
            .byId("idPensionSection")
            .setSelectedSubSection(id);
        } else {
          var id = "idPESub" + num;
          this.getView().byId(id).setVisible(true);
          var sub = this.getView()
            .byId("idPensionSection")
            .setSelectedSubSection(id);
          this.getView()
            .getModel("PLocalMDL")
            .setProperty("/NextVisible", true);
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
          // this.getView().byId("idPreview").setVisible(false);
        }
      },
      onPressPrevious: function () {
        this.getView().byId("idSubmit").setVisible(false);
        this.getView().byId("idSave").setVisible(false);
        this.getView().byId("idCancel").setVisible(false);
        // this.getView().byId("idPreview").setVisible(false);
        var sub = this.getView()
          .byId("idPensionSection")
          .getSelectedSubSection();
        this.getView().byId(sub).setVisible(false);
        var num = Number(sub.substring(7, 8)) - 1;

        switch (num) {
          case 0:
            this.getOwnerComponent().getRouter().navTo("Pension");
            break;
          case 1:
            this.getView()
              .getModel("PLocalMDL")
              .setProperty("/PreviousVisible", true);
            var id = "idPESub" + num;
            this.getView().byId(id).setVisible(true);
            var sub = this.getView()
              .byId("idPensionSection")
              .setSelectedSubSection(id);
            this.getView()
              .getModel("PLocalMDL")
              .setProperty("/NextVisible", true);
            break;
          default:
            var id = "idPESub" + num;
            this.getView().byId(id).setVisible(true);
            var sub = this.getView()
              .byId("idPensionSection")
              .setSelectedSubSection(id);
            this.getView()
              .getModel("PLocalMDL")
              .setProperty("/PreviousVisible", true);
            this.getView()
              .getModel("PLocalMDL")
              .setProperty("/NextVisible", true);
            break;
        }
      },
      onFileDeleted: function (oEvent) {
        this.deleteItemById(oEvent.getParameter("documentId"));
      },

      onStartUpload: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        if (cFiles > 0) {
          oUploadCollection.upload();
        }
      },

      onBeforeUploadStarts: function (oEvent) {
        var oSlug = new UploadCollectionParameter({
          name: "slug",
          value: oEvent.getParameter("fileName"),
        });
        oEvent.getParameters().addHeaderParameter(oSlug);
      },

      onUploadComplete: function (oEvent) {
        var FileName = oEvent.getParameter("files")[0].fileName;
        var oUploadCollection = this.getView().byId("UploadCollection");
        for (var i = 0; i < oUploadCollection.getItems().length; i++) {
          if (
            oUploadCollection.getItems()[i].getFileName() === sUploadedFileName
          ) {
            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
            break;
          }
        }
      },

      onSelectChange: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.setShowSeparators(
          oEvent.getParameters().selectedItem.getProperty("key")
        );
      },

      refreshData: function () {
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/RetirementDate", "");
        this.getView().getModel("PensionLocalMDL").setProperty("/PensionType", "");
        this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", false);
        this.getView().byId("idSubmit").setVisible(false);
        this.getView().byId("idSave").setVisible(false);
        this.getView().byId("idCancel").setVisible(false);
        // this.getView().byId("idPreview").setVisible(false);
        this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/IsFamilyMinor", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/AddIsFamilyMinor", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/IfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
        this.getView().getModel("PLocalMDL").setProperty("/NextVisible", false);
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/PreviousVisible", false);
        for (var i = 2; i < 6; i++) {
          var id = "idPESub" + i;
          this.getView().byId(id).setVisible(false);
        }
        this.getView().byId("idPESub1").setVisible(true);
        this.byId("idPensionSection").setSelectedSubSection("idPESub1");
        this.getView()
          .getModel("PLocalMDL")
          .setProperty("/DetailsVisible", true);

        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/PensionFraction", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FractionPension2", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/AccountNo", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineePernr", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineeBomEmployee", "No");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineeIsMinor", "No");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineeGuardianName", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineeGuardianAddress", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/NomineeGuardianRelation", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyName", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyRelation", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyIdentificationMarks", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyBomEmployee", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyPernr", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyIsMinor", "No");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyGuardianName", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyGuardianAddress", "");
        this.getView()
          .getModel("PensionLocalMDL")
          .setProperty("/FamilyGuardianRelation", "");

        // if (this.image) {
        //   this.image.setSrc(null);
        // }

      },
      onSubmit: function () {
        this.Type = "S";
        if (this.validateRequest()) {
          this.onCreateRequest();
        }
      },
      onSave: function () {
        this.Type = "D";
        this.onCreateRequest();
      },
      onPressPreview: function () {
        this.Type = "P";
        this.onCreateRequest();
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
      onCreateRequest: function () {
        var pernr = this.getView()
          .getModel("PLocalMDL")
          .getProperty("/Pernr");

        var oDateTimeInstance = sap.ui.core.format.DateFormat.getDateTimeInstance(
          {
            pattern: "yyyyMMddHHmmss",
          }
        );
        this.RequestId = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/RequestId");
        if (!this.RequestId) {
          this.RequestId = "PEN" + oDateTimeInstance.format(new Date()) + pernr;
        }

        var SubModel = this.getView().getModel("PensionLocalMDL");
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);
        jModel.oData.RequestId = this.RequestId;
        jModel.oData.RequestType = this.Type;
        jModel.oData.Branchcode = zcodeBranch;

        var Share = SubModel.oData.Shares;
        var Share1 = SubModel.oData.Shares1;
        var TotalShare = Number(Share) + Number(Share1);
        if (TotalShare < "100" || TotalShare > "100") {
          sap.m.MessageBox.information("Enter Share should be 100%");
          return;
        }



        jModel.oData.RetirementDate = this.getView()
          .getModel("PensionLocalMDL")
          .getProperty("/RetirementDate");
        jModel.oData.DateOfBirth = new Date(jModel.oData.DateOfBirth);
        jModel.oData.DateOfJoining = new Date(jModel.oData.DateOfJoining);
        jModel.oData.NOMINEEDOB = new Date(jModel.oData.NOMINEEDOB);
        // var dateFormat = sap.ui.core.format.DateFormat.getDateInstance({
        //   pattern: "dd.MM.yyyy"
        // });
        jModel.oData.FamilyAge = this.dateForSap(this.getView().byId("idAge").getDateValue());


        if (this.getView().getModel("oPayDetailsModel")) {
          jModel.oData.PayDetails = this.getView()
            .getModel("oPayDetailsModel")
            .getData();
        }
        // if (this.getView().getModel("LOPModel")) {
        //   jModel.oData.LopDates = this.getView().getModel("LOPModel").getData();
        // }
        // if (this.getView().getModel("SuspModel")) {
        //   jModel.oData.SuspensionDate = this.getView().getModel("SuspModel").getData();
        // }

        for (let i = 0; i < jModel.oData.LopDates.results.length; i++) {
          jModel.oData.LopDates.results[i].FromDate = this.dateForSap(jModel.oData.LopDates.results[i].FromDate);
          jModel.oData.LopDates.results[i].ToDate = this.dateForSap(jModel.oData.LopDates.results[i].ToDate);
        }

        for (let i = 0; i < jModel.oData.SuspensionDate.results.length; i++) {
          jModel.oData.SuspensionDate.results[i].FromDate = this.dateForSap(jModel.oData.SuspensionDate.results[i].FromDate);
          jModel.oData.SuspensionDate.results[i].ToDate = this.dateForSap(jModel.oData.SuspensionDate.results[i].ToDate);
        }

        if (jModel.oData.RequestType == "S") {
          if (jModel.oData.FamilyHandicap == "Yes" && !data[6].FileName) {
            sap.m.MessageBox.information("Please upload attachment for Nominee Physically Handicapped");
            return;
          }
          if (jModel.oData.AddNomineeHandicap == "Yes" && !data[7].FileName) {
            sap.m.MessageBox.information("Please upload attachment for Additional Physically Handicapped");
            return;
          }
        }

        //Attachments
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        //Remove deleted Attachments
        var UI_items = oUploadCollection.getItems();
        var oModelData = this.getView().getModel("AttachmentModel").getData();

        //final attachment list - to be pushed with payload
        // jModel.oData.RetirementDate = "";
        var oModel = this.getView().getModel("AttachmentModel");
        var oModelData = oModel.getData();
        var aFinalAttachArray = [];
        for (var k = 0; k < oModelData.length; k++) {
          var oDatTime1 = new Date();
          var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd.MM.yyyy",
          });
          var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "HH:mm:ss",
          });
          var oDate = oFormatDate.format(oDatTime1);
          var oTime = oFormatTime.format(oDatTime1);
          var aAttachObj = {
            Pernr: pernr,
            RequestId: this.RequestId,
            FileName: oModelData[k].Fname,
            Value: oModelData[k].Fdata,
            DocType: oModelData[k].DocType,
            MimeType: oModelData[k].Ftype,
          };
          aFinalAttachArray.push(aAttachObj);
        }
        jModel.oData.Attachments = aFinalAttachArray;
        // jModel.oData.PensionType = this.getView().getModel("oGlobalModel").getProperty("/PensionType");
        // jModel.oData.PensionType = this.PensionType;
        sap.ui.core.BusyIndicator.show(0);
        jModel.oData.PensionType = localStorage.getItem('PensionType');
        this.getView()
          .getModel()
          .create("/PensionSet", jModel.oData, {
            success: function (oData, response) {
              this.getView().getModel().setUseBatch(true);
              var bCompact = !!this.getView().$().closest(".sapUiSizeCompact")
                .length;
              sap.ui.core.BusyIndicator.hide();
              if (this.Type === "S") {
                sap.m.MessageBox.success(
                  "Penison Application with id " +
                  this.RequestId +
                  " has been successfully submitted",
                  {
                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                  }
                );
                var oFilter = [];
                var pernr = this.getView()
                  .getModel("PensionLocalMDL")
                  .getProperty("/Pernr");
                var filter = new sap.ui.model.Filter(
                  "Pernr",
                  sap.ui.model.FilterOperator.EQ,
                  pernr
                );
                oFilter.push(filter);
                this.getView()
                  .getModel()
                  .read("/PensionSet", {
                    filters: oFilter,
                    success: function (oData, response) {
                      var oHistoryModel = new sap.ui.model.json.JSONModel(
                        oData.results
                      );
                      this.getView().setModel(oHistoryModel, "oHistoryModel");
                    }.bind(this),
                    error: (this._fBackEndInvocationError)
                  });
                this.refreshData();
              } else if (this.Type === "D") {
                sap.m.MessageBox.success(
                  "Information you have entered has been successfully saved",
                  {
                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                  }
                );
              } else {
                var opdfViewer = new sap.m.PDFViewer();
                var sServiceURL = this.getView().getModel().sServiceUrl;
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
            // error: function (oError) {
            //   busy.close();
            //   if (
            //     JSON.parse(oError.responseText).error.innererror.errordetails
            //       .length > 0
            //   ) {
            //     sMsg = JSON.parse(oError.responseText).error.innererror
            //       .errordetails[0].message;
            //   } else {
            //     var sMsg = $(oError.responseText)
            //       .find("message")
            //       .first()
            //       .text();
            //   }
            //   sap.m.MessageBox.error(sMsg);
            // }.bind(this),
            error: (this._fBackEndInvocationError)

          });
      },
      onValueHelpWithSuggestionsRequestedBranch: function (oEvent) {

        this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
        this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag",
          "zterminalreq.Fragment.BranchValueHelp",
          this
        );
        this.getView().addDependent(this._oValueHelpDialogBranch);
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialogBranch.open();

      },
      fnCancelBranch: function () {
        this._oValueHelpDialogBranch.destroy();

      },

      onSearchBranchDescription: function (oEvent) {
        var sValue = oEvent.mParameters.newValue;
        var aFiltersDesc = [];
        aFiltersDesc.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "ZbranchText", operator: sap.ui.model.FilterOperator.Contains, value1: sValue })
          ],

        }));

        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZhrSrchBranchSet',
          filters: aFiltersDesc,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });

      },
      // onSearch function for F4
      onSearchBranch: function (oEvent) {
        // var sValue = oEvent.getParameter("value");
        var sValue = oEvent.mParameters.newValue;
        var aFilters = [];
        aFilters.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "Zbbranch", operator: sap.ui.model.FilterOperator.Contains, value1: sValue }),
            // new sap.ui.model.Filter({ path: "ZbranchText", operator: sap.ui.model.FilterOperator.Contains, value1: sValue })
          ],
          // and: true
        }));

        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: '/ZhrSrchBranchSet',
          filters: aFilters,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,

        });
        // var mParameters = {};
        // mParameters.filters = [aFilters];
        // mParameters.success = function (oData, response) {
        //   sap.ui.core.BusyIndicator.hide();
        //   // this.getView().getModel("historyMDL").setData(oData.results);
        //   // this._filterTable(new Filter({
        //   //   filters: aFilters,
        //   //   and: true
        //   // }));
        // }.bind(this),
        //   mParameters.error = function (error) {
        //     sap.m.MessageToast.show(JSON.parse(error.responseText).error.message.value);
        //   }

        // var oBackEndModel = that.getOwnerComponent().getModel();
        // oBackEndModel.read("/ZhrSrchBranchSet", mParameters);

      },

      handleValueHelpSelected: function (oEvent) {
        var oSelectedItem = oEvent.getParameter("selectedItem");
        this.EmpInput.setValue(oSelectedItem.getBindingContext().getObject().PERNR);
      },


      onConfirm: function (oEvent) {
        this.getView().byId("idPFNo").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
        that._oValueHelpDialog.close();
        that._oValueHelpDialog.destroy();
        that._oValueHelpDialog = null;
      },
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

      handleValueHelpSelected: function (oEvent) {
        var oSelectedItem = oEvent.getParameter("selectedItem");
        this.EmpInput.setValue(oSelectedItem.getBindingContext().getObject().PERNR);
      },

      onConfirmBranch: function (oEvent) {
        var value = oEvent.getSource().getBindingContext().getProperty("ZbranchText");
        zcodeBranch = oEvent.getSource().getBindingContext().getProperty("Zbbranch");
        this.getView().byId("idBranch").setValue(value);
        this._oValueHelpDialogBranch.destroy();
      },

      // f4 cancel functionality
      fnCancel: function () {
        this._oValueHelpDialog.close();
        this._oValueHelpDialog.destroy();
        this._oValueHelpDialog = null;
        this.CompanyCode = "*";
        this.branch = "N";
        this.zone = "N";
      },

      // initiating the F4
      onValueHelpWithSuggestionsRequested: function (oEvent) {

        this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
        this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag",
          "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions",
          this
        );
        this.getView().addDependent(this._oValueHelpDialog);
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialog.open();
        this.CompanyCode = this.getView().byId("idPFNo").getValue();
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
      // brach Check box in F4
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
      // zone Check Box in F4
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
      onPressAttach: function (oEvent) {
        var doctype = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getObject().DocumentType;
        var identi;
        switch (doctype) {
          case "Photograph of the Pensioner with Spouse/Family Pensioner":
            identi = "Photograph of the Pensioner with Family Pensioner";
            break;
          case "Signature of Pensioner":
            identi = "Signature of Pensioner";
            break;
          case "Signature of Family Pensioner":
            identi = "Signature of Family Pensioner";
            break;
          case "Signature of Gauradian(if Family Pensioner is minor)":
            identi = "Signature of Gauradian";
            break;
          case "Photograph of Guardian(if Family Pensioner is minor)":
            identi = "Photograph of Guardian";
            break;
          case "Others":
            identi = "Others";
            break;
          case "Photograph of the Pensioner":
            identi = "Photograph of the Pensioner";
            break;
          case "Nominee Physically Handicapped":
            identi = "Nominee Physically Handicapped";
            break;
          case "Additional Nominee Physically Handicapped":
            identi = "Additional Nominee Physically Handicapped";
            break;
          default:
        }
        that.DocType = identi;
        this.doctype = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getObject().DocumentType;
        this.path = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getPath();
        var Atachflag = this.getView()
          .getModel("AttachModel")
          .getProperty(this.path).Attachment;
        if (Atachflag === "true") {
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error("Allow only one Attachment", {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          return;
        }

        if (!this._AttacmentDialog) {
          this._AttacmentDialog = sap.ui.xmlfragment(
            "Attach",
            "zterminalreq.Fragment.CustomAttachments",
            this
          );
          this.getView().addDependent(this._AttacmentDialog);
        }
        this._AttacmentDialog.open();
      },

      handleCloseAttachments: function () {
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();
        this._AttacmentDialog.destroy();
        this._AttacmentDialog = null;
      },

      onChangeFile: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
        excelContent = [];
        if (
          window.File &&
          window.FileReader &&
          window.FileList &&
          window.Blob
        ) {
          this.handleFileSelect(oEvent);
        } else {
        }

      },
      handleFileSelect: function (evt) {
        var ftype1;
        var filedata = [];
        var j = 0;
        var files = evt.getParameters().files;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          var reader = new FileReader();
          var Linum = j;
          var fname = file.name;
          var ftype = file.type;
          if (ftype === "image/jpeg") {
            ftype1 = "image/jpeg";
          } else if (
            ftype ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ) {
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
              Fdata: base64,
              MimeType: ftype,
              DocType: that.DocType
            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var oModel = that.getView().getModel("AttachmentModel");
            var oModelData = oModel.getData();
            oModelData.push(xfdata);
          };
          if (FileReader.prototype.readAsBinaryString === undefined) {
            FileReader.prototype.readAsBinaryString = function (fileData) {
              var binary = "";
              var pt = this;
              var reader = new FileReader();
              reader.onload = function (readerEvt) {
                var bytes = new Uint8Array(reader.result);
                var length = bytes.byteLength;
                for (var i = 0; i < length; i++) {
                  binary += String.fromCharCode(bytes[i]);
                }
                pt.content = binary;
                $(pt).trigger("onload");
              };
              reader.readAsArrayBuffer(fileData);
              excelContent.push(filedata);
            };
          }
          reader.readAsBinaryString(file);
          j = j + 1;
        }
      },
      handleSaveAttachments: function (oEvent) {
        this.custattacharray.push({
          path: this.path,
        });
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        var Data = oUploadCollection.FUEl.files[0];

        var oDataModel = this.getView().getModel();
        if (this.doctype === "Photograph of the Pensioner") {
          if (Data.type.substring(0, 5) !== "image") {
            var sMessage = "Please select a valid image";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            return;
          }

          var oUploadCollection = sap.ui.core.Fragment.byId(
            "Attach",
            "UploadCollection"
          );
          var Data = oUploadCollection.FUEl.files[0];
          var path = URL.createObjectURL(Data);
          // this.image.setSrc(path);
        }

        var attachments = [];
        attachments.push(Data);

        var pernr = this.getView().getModel("PensionLocalMDL").getProperty("/Pernr");
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();
        this._AttacmentDialog.destroy();
        this._AttacmentDialog = null;

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/FileName", attachments[0].name);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableDelete", true);
        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableAttach", false);
      },

      onDeleteFile: function (oEvent) {
        var path = oEvent.getSource().getBindingContext("AttachModel").getPath();
        var accModel = this.getView().getModel("AttachmentModel");
        var accData = accModel.getData();
        for (var i in accData) {
          var name = this.getView().getModel("AttachModel").getProperty(path + "/FileName");
          if (accData[i].Fname === name) {
            accData.splice(i, 1);
          }
        }
        this.getView().getModel("AttachModel").setProperty(path + "/FileName", "");
        this.getView().getModel("AttachModel").setProperty(path + "/EnableDelete", false);
        this.getView().getModel("AttachModel").setProperty(path + "/EnableAttach", true);
      },

      onChangeSection: function (oEvent) {
        var oSectionTitle = oEvent.getParameters().section.getTitle();
        // if (oEvent.getSource().getSelectedSection().slice(64) == "idHistory") {
        if (oSectionTitle == "Claim History") {
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idNext").setVisible(false);
          this.getView().byId("idPrevious").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
        } else {
          for (var i = 2; i < 6; i++) {
            var id = "idPESub" + i;
            this.getView().byId(id).setVisible(false);
          }
          this.getView().byId("idPESub1").setVisible(true);
          this.byId("idPensionSection").setSelectedSubSection("idPESub1");
          this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
          this.getView().byId("idSubmit").setVisible(true);
          this.getView().byId("idSubmit").setVisible(false);
          this.getView().byId("idSave").setVisible(false);
          this.getView().byId("idCancel").setVisible(false);
        }
      },

      // onChangeSharePercent: function (oEvent) {
      //   var Percent = oEvent.mParameters.newValue;
      //   this.getView().byId("idNomSharePer").setEnabled(true);
      //   this.getView().byId("idNomShare").setEnabled(true);
      //   if (Percent > "100" || Percent < "100") {
      //     sap.m.MessageBox.information("Enter Share should be 100%");
      //   } else {
      //     this.getView().byId("idNomSharePer").setEnabled(false);
      //   }
      // },

      // onChangeAddSharePercent: function (oEvent) {
      //   var Percent = oEvent.mParameters.newValue;
      //   this.getView().byId("idNomShare").setEnabled(true);
      //   if (Percent > "100" || Percent < "100") {
      //     sap.m.MessageBox.information("Enter Share should be 100%");
      //   } else {
      //     this.getView().byId("idNomShare").setEnabled(false);
      //   }
      // },

      onPressDownload: function (oEvent) {
        this.path = oEvent.getSource().getBindingContext("oHistoryModel").getPath();

        var RequestId = this.getView().getModel("oHistoryModel").getProperty(this.path + "/RequestId");
        var pernr = RequestId.substring(17, 23);
        var sServiceURL = this.getView().getModel().sServiceUrl;
        var URI = sServiceURL + "/AttachmentSet(Pernr='" + pernr + "',RequestId='" + RequestId + "',FileName='SANCTION_LETTER.PDF')/$value";
        window.open(URI);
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

    });
  },

);
