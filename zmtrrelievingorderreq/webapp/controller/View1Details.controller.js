sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "zmtrrelievingorderreq/model/formatter"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller,formatter) {
        "use strict";
 var excelContent,that;
        return Controller.extend("zmtrrelievingorderreq.controller.View1Details", {
            formatter:formatter,
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('View1Details').attachPatternMatched(this._onObjectMatched, this);
              
            },
            _onObjectMatched:function(oEvent){
                this.ReqId = oEvent.getParameter('arguments').RequestId;
                this.PfNo = oEvent.getParameter('arguments').Pernr;
                var oModel = new sap.ui.model.json.JSONModel();
                this.getView().setModel(oModel, "PLocalMDL");
                var AttachModel = new sap.ui.model.json.JSONModel();
                AttachModel.setData([]);
                this.getView().setModel(AttachModel, "AttachModel");
                var obj = {
                    "Attachments": []
                };
                var oModel = new sap.ui.model.json.JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");

                var dateoModel = new sap.ui.model.json.JSONModel();
                this.getView().setModel(dateoModel, "dateoModel");

                this.getOwnerComponent().getModel().read("/RelOrderSet(Pernr='" + this.PfNo + "',RequestId='" + this.ReqId + "')", {
                    urlParameters: {
                        "$expand": "Attachment"
                    },
                    success: function (oData, response) {
                        this.getView().getModel("PLocalMDL").setProperty("/", oData);
                        this.getView().getModel("PLocalMDL").refresh(true);  
                        // this.getView().getModel("dateoModel").setProperty("/minDateMonthYr", oData.CreateDate);

                             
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
               
                var date = new Date();
                this.getView().getModel("dateoModel").setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth(), date.getDate()));
            },
            fnFinalSubmit:function(){
   if(this.getView().byId("UploadCollection").getItems().length === 0){
        sap.m.MessageBox.error("Please add Signature Attachment.");
   } else if(this.getView().byId("idProJoiDate").getValue() === "" ||this.getView().byId("idReleaseDate").getValue() === ""){
    sap.m.MessageBox.error("Please fill mandatory fields.");
   }
   else{
    var oHeadData = {}; 
    oHeadData.RequestId = this.getView().getModel("PLocalMDL").getData().RequestId;
    oHeadData.Pernr = this.getView().getModel("PLocalMDL").getData().Pernr;
    oHeadData.TransferType = this.getView().getModel("PLocalMDL").getData().TransferType;
    oHeadData.TransferText =this.getView().getModel("PLocalMDL").getData().TransferText ;
    oHeadData.CreateDate =this.getView().getModel("PLocalMDL").getData().CreateDate ;
    oHeadData.RequestedByPernr = this.getView().getModel("PLocalMDL").getData().RequestedByPernr;
    oHeadData.RequestStatus = this.getView().getModel("PLocalMDL").getData().RequestStatus;
    oHeadData.ApprovalStatus = this.getView().getModel("PLocalMDL").getData().ApprovalStatus;
    oHeadData.Zcadre = this.getView().getModel("PLocalMDL").getData().Zcadre;
    oHeadData.Zzone = this.getView().getModel("PLocalMDL").getData().Zzone;
    oHeadData.ZoneText = this.getView().getModel("PLocalMDL").getData().ZoneText;
    oHeadData.Zbranch = this.getView().getModel("PLocalMDL").getData().Zbranch;
    oHeadData.BranchText = this.getView().getModel("PLocalMDL").getData().BranchText;
    oHeadData.ZzoneAfRep = this.getView().getModel("PLocalMDL").getData().ZzoneAfRep;
    oHeadData.ZbranchAfRep = this.getView().getModel("PLocalMDL").getData().ZbranchAfRep;
    oHeadData.TransferOrder = this.getView().getModel("PLocalMDL").getData().TransferOrder;
    oHeadData.PhyHandicap = this.getView().getModel("PLocalMDL").getData().PhyHandicap;
    oHeadData.AGE =this.getView().getModel("PLocalMDL").getData().AGE;
    oHeadData.PropjoinDate = new Date(this.getView().byId("idProJoiDate").getDateValue().getTime() + 86400000 );
    oHeadData.ReleaseDate = new Date(this.getView().byId("idReleaseDate").getDateValue().getTime() + 86400000);
    oHeadData.Sname = this.getView().getModel("PLocalMDL").getData().Sname;
    oHeadData.PlansAfRep = this.getView().getModel("PLocalMDL").getData().PlansAfRep;
    oHeadData.PlansAfRepText =this.getView().getModel("PLocalMDL").getData().PlansAfRepText;
    oHeadData.ZzoneAfRepText = this.getView().getModel("PLocalMDL").getData().ZzoneAfRepText;
    oHeadData.ZbranchAfRepText = this.getView().getModel("PLocalMDL").getData().ZbranchAfRepText;
    oHeadData.TransfOrderAccDate = this.getView().getModel("PLocalMDL").getData().TransfOrderAccDate;
    oHeadData.TransfOrderAccTime = this.getView().getModel("PLocalMDL").getData().TransfOrderAccTime;
    oHeadData.InputFlag = "S";
    
    //Attachments
    var oUploadCollection = this.getView().byId("UploadCollection");
    var cFiles = oUploadCollection.getItems().length;
    var uploadInfo = cFiles + " file(s)";
    //Remove deleted Attachments
    var UI_items = oUploadCollection.getItems();
    var oModelData = this.getView().getModel("ProjectData").getData();
    if (oModelData.Attachments.length > 0) {
        for (var i = 0; i < oModelData.Attachments.length; i++) {
            var attachFound = false;
            var oModelData_fileName = oModelData.Attachments[i].Fname;
            for (var j = 0; j < UI_items.length; j++) {
                if (oModelData.Attachments[i].Fname == UI_items[j].getFileName()) {
                    attachFound = true;
                }
            }
            if (attachFound == false) {
                oModelData.Attachments.splice(i, 1);
            }
        }
    }

    //final attachment list - to be pushed with payload
    var oModel = this.getView().getModel("ProjectData");
    var oModelData = oModel.getData();
    var aFinalAttachArray = [];
    for (var k = 0; k < oModelData.Attachments.length; k++) {
        var oDatTime1 = new Date();
        var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "PThh'H'mm'M'ss'S'",
        });
        var oTime = oFormatTime.format(oDatTime1);
        var aAttachObj = {
            Pernr: this.getView().getModel("PLocalMDL").getData().Pernr,
            RequestId: this.getView().getModel("PLocalMDL").getData().RequestId,
            // TransferType:this.getView().getModel("PLocalMDL").getData().TransferType,
            CreateDate: oDatTime1,
            CreateTime: oTime,
            FileName: oModelData.Attachments[k].Fname,
            Value: oModelData.Attachments[k].Fdata,
            MimeType: oModelData.Attachments[k].Ftype,
            CallType:"",
        };
        // aFinalAttachArray.push(aAttachObj);
    }
    oHeadData.Attachment = aAttachObj;
var oBackEndModel = this.getOwnerComponent().getModel();
sap.ui.core.BusyIndicator.show(0);
debugger;
oBackEndModel.create(
    "/RelOrderSet", oHeadData, {
        success: jQuery.proxy(this._fcreateSuccess, this),
        error: jQuery.proxy(this._fBackEndInvocationError, this)
    });
   }
            },
            //Submit Success
            _fcreateSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                // if (response.statusCode == "201") {
                    sap.m.MessageBox.success("Relieving Order is issued.", {
                        title: "Success",
                        actions: [ sap.m.MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                that.onPressCancel();
                            }
                        }
            
                    });
               
            },
            
            _fBackEndInvocationError: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                var sMsg;
              
                    sMsg = oData.responseText;
                
                sap.m.MessageBox.error(sMsg);
            },
    onUpload: function (oEvent) {
   debugger;
    var data = this.getView().getModel("AttachModel").getData();
   
},
onChange: function (oEvent) {
    debugger;
    var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
    var oUploadCollection = oEvent.getSource();
    var oModel =  this.getView().getModel();
    var array = [];
    array.push(oEvent.getParameters().files[0]);
    oModel.refreshSecurityToken();
    // Header Token
    var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
        name: "x-csrf-token",
        value: oModel.getSecurityToken()
    });
    oUploadCollection.addHeaderParameter(oCustomerHeaderToken);
    var obj = {
        "FileContent": fileContent,
        "FileID": Math.floor(Math.random() * 143143),
    };
    var jmodel = this.getView().getModel("AttachModel").getData();
    jmodel.push(obj);
},
onUploadComplete: function (oEvent) {
    debugger;
    var oView = this.getView();
    var oBinding = oView.byId("UploadCollection").getBinding("items");
    var sUploadedFile = oEvent.getParameter("files")[0].fileName;
    if (!sUploadedFile) {
        var aUploadedFile = (oEvent.getParameters().getSource().getProperty("value")).split(/\" "/);
        sUploadedFile = aUploadedFile[0];
    }
    oItem = {
        "AttachID": jQuery.now().toString(),
        "FileName": sUploadedFile
    };
},
onFileDeleted: function (oEvent) {
   
},
onBeforeUploadStarts: function (oEvent) {
    debugger;
    var data = this.getView().getModel("AttachModel").getData();
    for (var k = 0; k < data.length; k++) {
        var oCustomerHeaderSlug = new UploadCollectionParameter({
            name: "slug",
            value: oEvent.getParameter("fileName")
        });
        oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
    }
},

 //Payload Attachment
 onAttachmentPress: function (oEvent) {
    debugger;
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
                sap.m.MessageBox.error(msg, {
                    title: "Information"
                });
                oEvent.getSource().removeItem(a);
                return;
            }
            else if( UI_items.length === 1){
                var msg = "You can not add multiple files.";
                sap.m.MessageBox.error(msg, {
                    title: "Information"
                });
                oEvent.getSource().removeItem(a);
                return;
            }
            else if(uploadedFileNam.length>50){
       
                var msg = "Files Name length should not be more than 50. Please rename the file and try uploading again";
                    sap.m.MessageBox.error(msg, {
                        title: "Information"
                    });
                    oEvent.getSource().removeItem(a);
                    return;
            }
        }
    
   

    sap.m.MessageToast.show("File Selected");
   
    excelContent = [];
    that = this;
    if (window.File && window.FileReader && window.FileList && window.Blob) {
        
        this.handleFileSelect(oEvent);
    } else {
        
    }
},

handleFileSelect: function (evt) {
    debugger;
    var ftype1;
    var filedata = [];
    var j = 0;
    //	var files = evt.target.files;
    var files = evt.getParameters().files;
    for (var i = 0; i < files.length; i++) {
        var file = files[i];
        var reader = new FileReader();
        var Linum = j;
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
onPressCancel:function(){
    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
    oRouter.navTo("RouteView1");
},
onPressPreview:function(){
    debugger;
    if(this.getView().byId("UploadCollection").getItems().length === 0){
        sap.m.MessageBox.error("Please add Signature Attachment.");
   }
   else if(this.getView().byId("idProJoiDate").getValue() === "" ||this.getView().byId("idReleaseDate").getValue() === ""){
    sap.m.MessageBox.error("Please fill mandatory fields.");
   }
   else{
    var oHeadData = {}; 
    oHeadData.RequestId = this.getView().getModel("PLocalMDL").getData().RequestId;
    oHeadData.Pernr = this.getView().getModel("PLocalMDL").getData().Pernr;
    oHeadData.TransferType = this.getView().getModel("PLocalMDL").getData().TransferType;
    oHeadData.TransferText =this.getView().getModel("PLocalMDL").getData().TransferText ;
    oHeadData.CreateDate =this.getView().getModel("PLocalMDL").getData().CreateDate ;
    oHeadData.RequestedByPernr = this.getView().getModel("PLocalMDL").getData().RequestedByPernr;
    oHeadData.RequestStatus = this.getView().getModel("PLocalMDL").getData().RequestStatus;
    oHeadData.ApprovalStatus = this.getView().getModel("PLocalMDL").getData().ApprovalStatus;
    oHeadData.Zcadre = this.getView().getModel("PLocalMDL").getData().Zcadre;
    oHeadData.Zzone = this.getView().getModel("PLocalMDL").getData().Zzone;
    oHeadData.ZoneText = this.getView().getModel("PLocalMDL").getData().ZoneText;
    oHeadData.Zbranch = this.getView().getModel("PLocalMDL").getData().Zbranch;
    oHeadData.BranchText = this.getView().getModel("PLocalMDL").getData().BranchText;
    oHeadData.ZzoneAfRep = this.getView().getModel("PLocalMDL").getData().ZzoneAfRep;
    oHeadData.ZbranchAfRep = this.getView().getModel("PLocalMDL").getData().ZbranchAfRep;
    oHeadData.TransferOrder = this.getView().getModel("PLocalMDL").getData().TransferOrder;
    oHeadData.PhyHandicap = this.getView().getModel("PLocalMDL").getData().PhyHandicap;
    oHeadData.AGE =this.getView().getModel("PLocalMDL").getData().AGE;
    oHeadData.PropjoinDate = new Date(this.getView().byId("idProJoiDate").getDateValue().getTime() + 60 * 60 * 24 * 1000);
    oHeadData.ReleaseDate =new Date(this.getView().byId("idReleaseDate").getDateValue().getTime() + 60 * 60 * 24 * 1000)
    //  this.getView().byId("idReleaseDate").getDateValue();
    oHeadData.Sname = this.getView().getModel("PLocalMDL").getData().Sname;
    oHeadData.PlansAfRep = this.getView().getModel("PLocalMDL").getData().PlansAfRep;
    oHeadData.PlansAfRepText =this.getView().getModel("PLocalMDL").getData().PlansAfRepText;
    oHeadData.ZzoneAfRepText = this.getView().getModel("PLocalMDL").getData().ZzoneAfRepText;
    oHeadData.ZbranchAfRepText = this.getView().getModel("PLocalMDL").getData().ZbranchAfRepText;
    oHeadData.TransfOrderAccDate = this.getView().getModel("PLocalMDL").getData().TransfOrderAccDate;
    oHeadData.TransfOrderAccTime = this.getView().getModel("PLocalMDL").getData().TransfOrderAccTime;
    oHeadData.OrgehAfRep = this.getView().getModel("PLocalMDL").getData().OrgehAfRep;
    oHeadData.OrgehAfRepText = this.getView().getModel("PLocalMDL").getData().OrgehAfRepText;
    oHeadData.InputFlag = "P";
    
    //Attachments
    var oUploadCollection = this.getView().byId("UploadCollection");
    var cFiles = oUploadCollection.getItems().length;
    var uploadInfo = cFiles + " file(s)";
    //Remove deleted Attachments
    var UI_items = oUploadCollection.getItems();
    var oModelData = this.getView().getModel("ProjectData").getData();
    if (oModelData.Attachments.length > 0) {
        for (var i = 0; i < oModelData.Attachments.length; i++) {
            var attachFound = false;
            var oModelData_fileName = oModelData.Attachments[i].Fname;
            for (var j = 0; j < UI_items.length; j++) {
                if (oModelData.Attachments[i].Fname == UI_items[j].getFileName()) {
                    attachFound = true;
                }
            }
            if (attachFound == false) {
                oModelData.Attachments.splice(i, 1);
            }
        }
    }

    //final attachment list - to be pushed with payload
    var oModel = this.getView().getModel("ProjectData");
    var oModelData = oModel.getData();
    var aFinalAttachArray = [];
    for (var k = 0; k < oModelData.Attachments.length; k++) {
        var oDatTime1 = new Date();
        var oFormatTime = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "PThh'H'mm'M'ss'S'",
        });
        var oTime = oFormatTime.format(oDatTime1);
        var aAttachObj = {
            Pernr: this.getView().getModel("PLocalMDL").getData().Pernr,
            RequestId: this.getView().getModel("PLocalMDL").getData().RequestId,
            // TransferType:this.getView().getModel("PLocalMDL").getData().TransferType,
            CreateDate: oDatTime1,
            CreateTime: oTime,
            FileName: oModelData.Attachments[k].Fname,
            Value: oModelData.Attachments[k].Fdata,
            MimeType: oModelData.Attachments[k].Ftype,
            CallType:"P",
        };
        
    }
    oHeadData.Attachment = aAttachObj;
var oBackEndModel = this.getOwnerComponent().getModel();
sap.ui.core.BusyIndicator.show(0);
debugger;
oBackEndModel.create(
    "/RelOrderSet", oHeadData, {
        success: jQuery.proxy(this._fncreatePreviewSuccess, this),
        error: jQuery.proxy(this._fBackEndInvocationError, this)
    });
   }           
},

// _fncreatePreviewSuccess:function(oData){
//     sap.ui.core.BusyIndicator.hide();
//     var sUrl = oData.Attachment.Url;
//      sUrl = sUrl.replace("$VALUE", "$value");
//        var opdfViewer = new sap.m.PDFViewer();
//          this.getView().addDependent(opdfViewer);
//              opdfViewer.setSource(oData.Attachment.Url);
//             opdfViewer.setShowDownloadButton(false);
//             opdfViewer.setTitle("Relieving Order");
//             opdfViewer.open();
// },
_fncreatePreviewSuccess:function(oData){
    sap.ui.core.BusyIndicator.hide();

    var sUrl = oData.Attachment.Url;

    // Change $VALUE to $value
    sUrl = sUrl.replace("$VALUE", "$value");

    console.log("Modified URL:", sUrl);

    var opdfViewer = new sap.m.PDFViewer();
    this.getView().addDependent(opdfViewer);

    opdfViewer.setSource(sUrl);
    opdfViewer.setShowDownloadButton(false);
    opdfViewer.setTitle("Relieving Order");
    opdfViewer.open();
},
onDateChange:function(oEvent,sKey){
    debugger
    var ReleaseDate = this.getView().byId("idReleaseDate").getValue();
    var ProJoiDate =this.getView().byId("idProJoiDate").getValue();
    var ToCreateDate = this.getView().byId("idTOCreateDate").getValue();
   

    // if (ReleaseDate > ProJoiDate) {
    //     sap.m.MessageBox.error("Release date should not be greater than Proposed joining date");
    //   } 
    //   else {
        if (ReleaseDate< ToCreateDate){
        sap.m.MessageBox.error("Relieving date should be greater than Transfer Order Creation Date");
        }
    // }
  },  
        });
    });
