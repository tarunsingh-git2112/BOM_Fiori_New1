//@ui5-bundle zterminalreq/Component-preload.js
sap.ui.predefine("zterminalreq/Component", ["sap/ui/core/UIComponent", "sap/ui/Device", "zterminalreq/model/models"], function(e, t, i) {
    "use strict";
    return e.extend("zterminalreq.Component", {
        metadata: {
            manifest: "json"
        },
        init: function() {
            e.prototype.init.apply(this, arguments);
            this.getRouter().initialize();
            this.setModel(i.createDeviceModel(), "device")
        }
    })
});
sap.ui.predefine("zterminalreq/controller/App.controller", ["sap/ui/core/mvc/Controller"], function(n) {
    "use strict";
    return n.extend("zterminalreq.controller.App", {
        onInit: function() {}
    })
});
sap.ui.predefine("zterminalreq/controller/Master.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"], function(e, t) {
    "use strict";
    var i;
    return e.extend("zterminalreq.controller.Master", {
        onInit: function() {
            if (typeof window !== "undefined") {
                window.MasterView = this
            }
            this._oMultiInput = sap.ui.getCore().byId("idSwitchUserInput");
            this.branch = "N";
            this.zone = "N";
            i = new t([]);
            this.getView().setModel(i, "MainLocalMDL");
            i.setSizeLimit(1e4);
            var e = sap.ui.core.UIComponent.getRouterFor(this);
            e.attachRouteMatched(this.routeMatched, this)
        },
        routeMatched: function(e) {
            var t = e.getParameters();
            var i = t.name;
            if (i === "Pension") {
                this.onPressPension()
            } else if (i === "PF") {
                this.onPressPF()
            } else if (i === "PFCertificate") {
                this.onPressPFCertificate()
            }
        },
        onPressPension: function() {
            var e = sap.ui.core.UIComponent.getRouterFor(this);
            e.navTo("Pension");
            this.getOwnerComponent().getRouter().navTo("Pension");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressPF: function() {
            this.getOwnerComponent().getRouter().navTo("PF");
            var e = sap.ui.core.UIComponent.getRouterFor(this);
            e.navTo("PF");
            this.getView().getModel("oGlobalModel").setProperty("/PFTitle", "Provident fund / Gratuity Application");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressGratuity: function() {
            this.getOwnerComponent().getRouter().navTo("PF");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("oGlobalModel").setProperty("/PFTitle", "Provident fund / Gratuity Application");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressLifeCertificate: function() {
            this.getOwnerComponent().getRouter().navTo("LifeCertificate");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressPPOCertificate: function() {
            this.getOwnerComponent().getRouter().navTo("PPOCertificate");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressNomination: function() {
            this.getOwnerComponent().getRouter().navTo("Nomination");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressRetireeCom: function() {
            this.getOwnerComponent().getRouter().navTo("RetireeCom");
            this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
            this.getView().getModel("MainLocalMDL").setProperty("/PensionBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PfBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/GratuityBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/LifeCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/PPOCertificateBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/NominationBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/RetireeComBtnType", "Emphasized");
            this.getView().getModel("MainLocalMDL").setProperty("/PLExitBtnType", "Transparent");
            this.getView().getModel("MainLocalMDL").setProperty("/BPSBtnType", "Transparent")
        },
        onPressPLEncashOnExit: function() {
            var e = sap.ushell.Container.getService("CrossApplicationNavigation");
            var t = e && e.hrefForExternal({
                target: {
                    semanticObject: "TerminalBenefits",
                    action: "plrequest"
                }
            }) || "";
            e.toExternal({
                target: {
                    shellHash: t
                }
            })
        },
        onPressBPSSanction: function() {
            var e = sap.ushell.Container.getService("CrossApplicationNavigation");
            var t = e && e.hrefForExternal({
                target: {
                    semanticObject: "TerminalBenefits",
                    action: "BPS"
                }
            }) || "";
            e.toExternal({
                target: {
                    shellHash: t
                }
            })
        },
        onPressSwitchUser: function(e, t, i) {
            this._switchUserSource = t;
            this._switchUserModel = i;
            if (!this.oSwitchUserDialog) {
                this.oSwitchUserDialog = sap.ui.xmlfragment("zterminalreq.Fragment.SwitchUserDialog", this);
                this.getView().addDependent(this.oSwitchUserDialog)
            }
            this.oSwitchUserDialog.open()
        },
        onSwitchUserOk: function() {
            var e = sap.ui.getCore().byId("idSwitchUserInput").getValue();
            if (e) {
                this.oSwitchUserDialog.close();
                sap.ui.getCore().byId("idSwitchUserInput").setValue("");
                this.oSwitchUserDialog.destroy();
                this.oSwitchUserDialog = null;
                var t = this._switchUserSource;
                var i = this._switchUserModel;
                if (!t || !i) {
                    return
                }
                var a = t.getView().getModel(i).getProperty("/Pernr");
                switch (i) {
                case "PLocalMDL":
                case "PfLocalMDL":
                    t.getPensionDetails(a, e);
                    break;
                case "oPPOMDL":
                    t.getEmployeeDetails(a, e);
                    break;
                case "InvHeader":
                    t.fnGO(e);
                    break;
                case "oDataModel":
                    t.oDataFetch(a, e);
                    break
                }
                this._switchUserSource = null;
                this._switchUserModel = null
            } else {
                this.oSwitchUserDialog.close()
            }
        },
        onSwitchUserCancel: function() {
            if (this.oSwitchUserDialog) {
                this.oSwitchUserDialog.destroy();
                this.oSwitchUserDialog = null
            }
            this._switchUserSource = null;
            this._switchUserModel = null
        },
        onSearch: function(e) {
            var t = e.mParameters.query;
            this.CompanyCode = t;
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var i = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + i,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        handleValueHelpSelected: function(e) {
            var t = e.getParameter("selectedItem");
            this.EmpInput.setValue(t.getBindingContext().getObject().PERNR)
        },
        onConfirm: function(e) {
            sap.ui.getCore().byId("idSwitchUserInput").setValue(e.getSource().getBindingContext().getProperty("PERNR"));
            this._oValueHelpDialog.destroy()
        },
        fnCancel: function() {
            this._oValueHelpDialog.destroy();
            this.CompanyCode = "*";
            this.branch = "N";
            this.zone = "N"
        },
        onValueHelpWithSuggestionsRequested: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions", this);
            this.EmpInput = e.getSource();
            this._oValueHelpDialog.open();
            this.CompanyCode = e.getSource().getValue();
            sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBox: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
            if (e === true) {
                this.branch = "Y"
            } else {
                this.branch = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBoxzone: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
            if (e === true) {
                this.zone = "Y"
            } else {
                this.zone = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        }
    })
});
sap.ui.predefine("zterminalreq/controller/Nomination.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/ui/core/format/DateFormat", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Button", "sap/m/MessageToast", "sap/m/UploadCollectionParameter", "sap/m/upload/Uploader", "sap/ui/core/library"], function(e, t, a, r, o, i, s, l, n, d) {
    "use strict";
    var g, p, h, u, m, c, f, b, y, w, M = true, S, D;
    D = d.ValueState;
    return e.extend("zterminalreq.controller.Nomination", {
        onInit: function() {
            this.getOwnerComponent().getRouter().getRoute("Nomination").attachPatternMatched(this._onObjectMatched, this)
        },
        _onObjectMatched: function(e) {
            g = this;
            g.getView().byId("idExitFull").setVisible(false);
            e: "N";
            e: "N";
            g.getView().byId("idBenefitType").attachBrowserEvent("keydown", function(e) {
                if (e.keyCode !== 13) {
                    e.preventDefault()
                }
            });
            p = new t([]);
            this.getView().setModel(p, "NomHeaderMDL");
            h = new t([]);
            h.setData([{
                Name: "",
                Naddress: "",
                Relation: "",
                Share: "",
                Dob: "",
                Gaddress: "",
                Pernr: c,
                Subtype: f,
                BenefitType: b
            }]);
            g.getView().setModel(h, "NomTableMDL");
            var a = {
                Attachments: []
            };
            var r = new t(a);
            this.getView().setModel(r, "ProjectData");
            w = this.getOwnerComponent().getModel("NominationData");
            var o = sap.ushell.Container.getService("UserInfo").getUser().getId();
            u = o.substring(2, 7);
            m = "";
            var i = [];
            var s = this.getOwnerComponent().getModel("NominationData");
            sap.ui.core.BusyIndicator.show();
            i.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,u));
            s.read("/EmpDetailsSet()", {
                urlParameters: {
                    $expand: "NomineeDetailsSet"
                },
                filters: i,
                success: g._fGetHeaderSuccess,
                error: g._fBackEndInvocationError
            });
            g.getView().getModel("oGlobalModel").setProperty("/Visible", false);
            g.getView().getModel("oGlobalModel").setProperty("/Editable", false);
            var l = new Date;
            g.getView().getModel("oGlobalModel").setProperty("/maxDate", l)
        },
        _fGetHeaderSuccess: function(e) {
            sap.ui.core.BusyIndicator.hide();
            g.getView().getModel("NomHeaderMDL").setData(e.results[0]);
            S = g.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
            var a = S.substring(3, 8);
            g.getView().getModel("NomHeaderMDL").setProperty("/Pernr", a);
            var r = new Date("2010","03","01");
            if (e.results[0].JoiningDate >= r) {
                g.getView().byId("idPF").setEnabled(false)
            } else {
                g.getView().byId("idPF").setEnabled(true)
            }
            if (e.results[0].Persg == "R") {
                g.getView().byId("idBOMServing").setEnabled(false);
                g.getView().byId("idGratuity").setEnabled(false);
                g.getView().byId("idPF").setEnabled(false);
                g.getView().byId("idIBAServing").setEnabled(false)
            } else {
                g.getView().byId("idBOMServing").setEnabled(true);
                g.getView().byId("idGratuity").setEnabled(true);
                g.getView().byId("idPF").setEnabled(true);
                g.getView().byId("idIBAServing").setEnabled(true)
            }
            g.getView().getModel("oGlobalModel").setProperty("/Visible", false);
            g.getView().getModel("oGlobalModel").setProperty("/Editable", false);
            h = new t([]);
            h.setData([{
                Name: "",
                Naddress: "",
                Relation: "",
                Share: "",
                Dob: "",
                Gaddress: "",
                Pernr: c,
                Subtype: f,
                BenefitType: b
            }]);
            g.getView().setModel(h, "NomTableMDL")
        },
        onChangeType: function(e) {
            c = this.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
            f = this.getView().getModel("NomHeaderMDL").getProperty("/Subtype");
            b = this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType");
            var t = this.getOwnerComponent().getModel("NominationData");
            sap.ui.core.BusyIndicator.show();
            if (m !== "") {
                var a = [];
                a.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,m));
                a.push(new sap.ui.model.Filter("Subtype",sap.ui.model.FilterOperator.EQ,f));
                t.read("/EmpDetailsSet()", {
                    urlParameters: {
                        $expand: "NomineeDetailsSet"
                    },
                    filters: a,
                    success: g._fGetNominationSuccess,
                    error: g._fBackEndInvocationError
                })
            } else {
                var a = [];
                a.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,u));
                a.push(new sap.ui.model.Filter("Subtype",sap.ui.model.FilterOperator.EQ,f));
                t.read("/EmpDetailsSet()", {
                    urlParameters: {
                        $expand: "NomineeDetailsSet"
                    },
                    filters: a,
                    success: g._fGetNominationSuccess,
                    error: g._fBackEndInvocationError
                })
            }
        },
        _fGetNominationSuccess: function(e) {
            sap.ui.core.BusyIndicator.hide();
            if (e.results[0].NomineeDetailsSet.results.length > 0) {
                g.getView().getModel("NomTableMDL").setData(e.results[0].NomineeDetailsSet.results);
                g.getView().getModel("oGlobalModel").setProperty("/Editable", true);
                g.getView().getModel("oGlobalModel").setProperty("/Visible", false)
            } else {
                h = new t([]);
                h.setData([{
                    Name: "",
                    Naddress: "",
                    Relation: "",
                    Share: "",
                    Dob: "",
                    Gaddress: "",
                    Pernr: c,
                    Subtype: f,
                    BenefitType: b
                }]);
                g.getView().setModel(h, "NomTableMDL");
                g.getView().getModel("oGlobalModel").setProperty("/Visible", true);
                g.getView().getModel("oGlobalModel").setProperty("/Editable", false);
                g.getView().getModel("oGlobalModel").setProperty("/Visible", true)
            }
        },
        onPressEdit: function() {
            g.getView().getModel("oGlobalModel").setProperty("/Visible", true);
            g.getView().getModel("oGlobalModel").setProperty("/Editable", false)
        },
        _fBackEndInvocationError: function(e, t) {
            sap.ui.core.BusyIndicator.hide();
            var a;
            if (JSON.parse(e.responseText).error.innererror.errordetails.length > 0) {
                a = JSON.parse(e.responseText).error.innererror.errordetails[0].message
            } else {
                a = e.responseText
            }
            sap.m.MessageBox.error(a)
        },
        onPressAdd: function(e) {
            var t = this.getView().getModel("NomTableMDL").getData();
            if (t.length > 0) {
                for (var a = 0; a < t.length; a++) {
                    if (t[a].Name == "" || t[a].Relation == "" || t[a].Share == "" || t[a].Naddress == "") {
                        var o = "Please enter all the fields in the selected row before adding a new row";
                        r.warning(o, {
                            title: "Information"
                        })
                    }
                }
            }
            if (o == undefined) {
                var i = this.getView().getModel("NomTableMDL").getData();
                i.push({
                    Name: "",
                    Naddress: "",
                    Relation: "",
                    Share: "",
                    Dob: "",
                    Gaddress: "",
                    Pernr: c,
                    Subtype: f,
                    BenefitType: b
                });
                this.getView().getModel("NomTableMDL").setData(i)
            }
        },
        onPressDelete: function(e) {
            var t = this.getView().byId("idNominationTable").getSelectedItem().getBindingContext("NomTableMDL").getPath().split("/")[1];
            var a = this.getView().getModel("NomTableMDL");
            var r = a.getData();
            r.splice(t, 1);
            this.getView().getModel("NomTableMDL").setData(r)
        },
        onValidate: function() {
            y = 0;
            var e = false;
            var t = this.getView().byId("UploadCollection")
              , a = t.getItems().length;
            if (a == 0) {
                e = true;
                var o = "Nomination Form is mandatory";
                r.warning(o, {
                    title: "Information"
                });
                return false
            }
            var i = this.getView().getModel("NomTableMDL").getData();
            if (this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType") == "") {
                sap.m.MessageBox.error("Please select the benefit type before submitting the request");
                return false
            } else if (i.length > 0) {
                for (var s = 0; s < i.length; s++) {
                    y = y + Number(i[s].Share);
                    if (i[s].Name == "" || i[s].Relation == "" || i[s].Share == "" || i[s].Naddress == "") {
                        var o = "Please enter all the fields in the table before submitting the request";
                        r.warning(o, {
                            title: "Information"
                        });
                        return false
                    }
                }
                return true
            } else {
                return true
            }
        },
        handleLiveChange: function(e) {
            var t = d.ValueState;
            var a = e.getSource()
              , r = a.getValue().length
              , o = a.getMaxLength()
              , i = r > o ? t.Warning : t.None;
            a.setValueState(i)
        },
        onPressSubmit: async function() {
            if (this.onValidate()) {
                g.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", false);
                var e = {};
                e.Pernr = this.getView().getModel("NomHeaderMDL").getProperty("/Pernr");
                e.Ename = this.getView().getModel("NomHeaderMDL").getProperty("/Ename");
                e.Cadre = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre");
                e.Cadre_T = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre_T");
                e.Branch = this.getView().getModel("NomHeaderMDL").getProperty("/Branch");
                e.Branch_T = this.getView().getModel("NomHeaderMDL").getProperty("/Branch_T");
                e.Zone_C = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_C");
                e.Zone_T = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_T");
                e.NomineeDetailsSet = [];
                await g.onStartUpload();
                var t = this.getView().getModel("NomTableMDL").getData();
                if (t.length > 0) {
                    for (var a = 0; a < t.length; a++) {
                        e.NomineeDetailsSet.push({
                            Name: t[a].Name,
                            Naddress: t[a].Naddress,
                            Relation: t[a].Relation,
                            Share: t[a].Share,
                            Gaddress: t[a].Gaddress,
                            Pernr: c,
                            Subtype: f,
                            BenefitType: b
                        })
                    }
                }
                if (y !== 100) {
                    sap.m.MessageBox.error("Total Share should always be 100");
                    g.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", true);
                    return false
                } else if (M == true) {
                    var r = this.getOwnerComponent().getModel("NominationData");
                    r.setUseBatch(false);
                    sap.ui.core.BusyIndicator.show(0);
                    r.create("/EmpDetailsSet", e, {
                        success: jQuery.proxy(this._fcreateSuccess, this),
                        error: jQuery.proxy(this._fBackEndInvocationError, this)
                    })
                }
            }
        },
        _fcreateSuccess: function(e, t) {
            sap.ui.core.BusyIndicator.hide();
            g.getView().getModel("oGlobalModel").setProperty("/SubmitEnable", true);
            if (t.statusCode == "201") {
                sap.m.MessageBox.success("Successfully submitted!", {
                    title: "Success",
                    actions: [r.Action.OK],
                    emphasizedAction: sap.m.MessageBox.Action.OK,
                    onClose: function(e) {
                        if (e === "OK") {
                            g.onPressCancel()
                        }
                    }
                })
            } else {
                sap.m.MessageBox.error("Error Occured at backend", {
                    title: "Error"
                })
            }
        },
        onPressCancel: function() {
            this.getView().getModel("NomHeaderMDL").setProperty("/BenefitType", "");
            this.getView().getModel("NomHeaderMDL").setProperty("/Subtype", "");
            this.getView().getModel("NomTableMDL").setProperty("/", "")
        },
        onPressSwitchUser: function() {
            if (!this.oSwitchUserDialog) {
                this.oSwitchUserDialog = sap.ui.xmlfragment("swicthUser", "zterminalreq.Fragment.SwitchUserDialog", this);
                this.getView().addDependent(this.oSwitchUserDialog)
            }
            this.getView().getModel("oGlobalModel").setProperty("/sOthersPernr", "");
            this.oSwitchUserDialog.open()
        },
        onValueHelpWithSuggestionsRequested: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions", this);
            this.getView().addDependent(this._oValueHelpDialog);
            this.EmpInput = e.getSource();
            this._oValueHelpDialog.open();
            this.CompanyCode = sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").getValue();
            sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onSearch: function(e) {
            var t = e.mParameters.query;
            this.CompanyCode = t;
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var a = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBox: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
            if (e === true) {
                this.branch = "Y"
            } else {
                this.branch = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBoxzone: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
            if (e === true) {
                this.zone = "Y"
            } else {
                this.zone = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onConfirm: function(e) {
            sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").setValue(e.getSource().getBindingContext().getProperty("PERNR"));
            this._oValueHelpDialog.destroy()
        },
        fnCancel: function() {
            this._oValueHelpDialog.destroy();
            this.CompanyCode = "*";
            this.branch = "N";
            this.zone = "N"
        },
        onSwitchUserOk: function(e) {
            var t = sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").getValue();
            if (t) {
                this._fnDisplayOtherPernr(t);
                sap.ui.core.Fragment.byId("swicthUser", "idSwitchUserInput").setValue("");
                this.oSwitchUserDialog.close();
                this.oSwitchUserDialog.destroy();
                this.oSwitchUserDialog = null
            } else {
                this.oSwitchUserDialog.close()
            }
        },
        _fnDisplayOtherPernr: function(e) {
            if (e.trim() !== "") {
                m = e;
                this.getView().byId("idOthersSwitchUserBtn").setType("Emphasized");
                this.getView().byId("idSelfSwitchUserBtn").setType("Transparent");
                this.resetPageData()
            } else {
                sap.m.MessageToast.show("Enter Employee Number")
            }
        },
        onSwitchUserCancel: function() {
            this.oSwitchUserDialog.destroy();
            this.oSwitchUserDialog = null
        },
        onPressSelfUser: function(e) {
            if (e.getSource().getType() !== "Emphasized") {
                m = "";
                this.getView().byId("idOthersSwitchUserBtn").setType("Transparent");
                this.getView().byId("idSelfSwitchUserBtn").setType("Emphasized");
                this.resetPageData()
            } else {
                sap.m.MessageToast.show("Already in self mode")
            }
        },
        resetPageData: function() {
            var e = this.getOwnerComponent().getModel("NominationData");
            sap.ui.core.BusyIndicator.show();
            if (m !== "") {
                var t = [];
                t.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,m));
                e.read("/EmpDetailsSet()", {
                    urlParameters: {
                        $expand: "NomineeDetailsSet"
                    },
                    filters: t,
                    success: g._fGetHeaderSuccess,
                    error: g._fBackEndInvocationError
                })
            } else {
                var t = [];
                t.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,u));
                e.read("/EmpDetailsSet()", {
                    urlParameters: {
                        $expand: "NomineeDetailsSet"
                    },
                    filters: t,
                    success: g._fGetHeaderSuccess,
                    error: g._fBackEndInvocationError
                })
            }
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(false);
            this.getView().byId("idExitFull").setVisible(true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false)
        },
        onChange: function(e) {
            var t = e.getParameter("files")[0] && e.getParameter("files")[0];
            e.getSource().removeAllItems();
            var a = e.getSource();
            var o = new sap.m.UploadCollectionParameter({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            a.addHeaderParameter(o);
            var t = e.getParameter("files")[0] && e.getParameter("files")[0];
            var i = t.name;
            var s = e.getSource().getItems();
            for (var l = 0; l < s.length; l++) {
                if (i == s[l].getFileName()) {
                    var n = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
                    r.success(n, {
                        title: "Information"
                    });
                    e.getSource().removeItem(l);
                    return
                }
            }
            var d = this.getView().getModel("ProjectData");
            var g = d.getData();
            var p = {
                FileContent: t,
                FileID: Math.floor(Math.random() * 143143)
            };
            g.Attachments = [];
            g.Attachments.push(p)
        },
        onFileDeleted: function(e) {
            s.show("Event fileDeleted triggered")
        },
        onFilenameLengthExceed: function() {
            s.show("Maximum characters of length 50 is allowed for file name")
        },
        onStartUpload: async function(e) {
            var t = this.getView().byId("UploadCollection");
            var a = t.getItems().length;
            var r = a + " file(s)";
            var o = t.getItems();
            var i = this.getView().getModel("ProjectData").getData();
            if (i.Attachments.length > 0) {
                for (var s = 0; s < i.Attachments.length; s++) {
                    var l = false;
                    var n = i.Attachments[s].FileContent.name;
                    for (var d = 0; d < o.length; d++) {
                        if (i.Attachments[s].FileContent.name == o[d].getFileName()) {
                            l = true
                        }
                    }
                    if (l == false) {
                        i.Attachments.splice(s, 1)
                    }
                }
            }
            if (a > 0) {
                t.upload()
            }
        },
        onBeforeUploadStarts: async function(e) {
            var t = this.getView().getModel("ProjectData");
            var a = t.getData();
            var r = a.Attachments.length;
            for (var o = 0; o < r; o++) {
                var i = 0;
                var s = new sap.m.UploadCollectionParameter({
                    name: "slug",
                    value: e.getParameter("fileName")
                });
                e.getParameters().addHeaderParameter(s);
                var l = this;
                var n = this.getView().getModel("NomHeaderMDL").getProperty("/BenefitType");
                var d = this.getView().getModel("NomHeaderMDL").getProperty("/Branch");
                var g = this.getView().getModel("NomHeaderMDL").getProperty("/Zone_C");
                var p = this.getView().getModel("NomHeaderMDL").getProperty("/Cadre");
                this.slug = S + "|" + d + "|" + g + "|" + p + "|" + a.Attachments[o].FileContent.name + "|" + n;
                var h = {
                    "x-csrf-token": w.getSecurityToken(),
                    slug: this.slug
                };
                sap.ui.core.BusyIndicator.show(0);
                await new Promise( (e, t) => {
                    jQuery.ajax({
                        type: "POST",
                        url: w.sServiceUrl + "/AttachmentSet",
                        headers: h,
                        cache: false,
                        contentType: false,
                        processData: false,
                        data: a.Attachments[o].FileContent,
                        async: false,
                        success: function(e) {
                            i++;
                            if (r === i) {
                                sap.ui.core.BusyIndicator.hide();
                                a.Attachments = []
                            }
                            M = true
                        },
                        error: function(e) {
                            sap.ui.core.BusyIndicator.hide();
                            var t = new DOMParser;
                            var a = t.parseFromString(e.responseText, "application/xml");
                            sap.m.MessageBox.show(a.documentElement.textContent);
                            M = false
                        }
                    })
                }
                )
            }
        },
        onUploadComplete: function(e) {
            var t = e.getParameter("files")[0].fileName;
            setTimeout(function() {
                var e = this.getView().byId("UploadCollection");
                for (var a = 0; a < e.getItems().length; a++) {
                    if (e.getItems()[a].getFileName() === t) {
                        e.removeItem(e.getItems()[a]);
                        break
                    }
                }
            }
            .bind(this), 8e3)
        }
    })
});
sap.ui.predefine("zterminalreq/controller/PF.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "sap/ui/comp/valuehelpdialog/ValueHelpDialog", "zterminalreq/model/formatter"], function(e, t, i, a, s, r, o, l, n, d, g, u, h, c) {
    "use strict";
    var b, V, p, f;
    return e.extend("zterminalreq.controller.PF", {
        onInit: function() {
            b = this;
            var e = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(e, "oClaimHistoryModel");
            var t = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(t, "oPayDetailsModel");
            var i = new sap.ui.model.json.JSONModel;
            this.getView().setModel(i, "AttachmentModel");
            this.getOwnerComponent().getRouter().getRoute("PF").attachPatternMatched(this._onObjectMatched, this);
            f = new sap.ui.model.json.JSONModel([]);
            this.getView().byId("idLoansTable").setModel(f, "oLoansModel")
        },
        _onObjectMatched: function() {
            var e = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(e, "LOPModel")
        },
        onPressSwitchUser: function(e) {
            MasterView.onPressSwitchUser(e, this, "PfLocalMDL")
        },
        onRadioButtonSelect: function(e) {
            var t = e.getSource().getSelectedIndex();
            if (t == 1) {
                this.getView().byId("idPFDetailsform1").setVisible(true)
            } else {
                this.getView().byId("idPFDetailsform1").setVisible(false)
            }
            var i = e.getSource().getSelectedButton().getText();
            this.getView().getModel("PfLocalMDL").setProperty("/ApplicantType", i)
        },
        onPressDownload: function(e) {
            this.path = e.getSource().getBindingContext("oClaimHistoryModel").getPath();
            var t = this.getView().getModel("oClaimHistoryModel").getProperty(this.path + "/RequestId");
            var i = t.substring(16, 23);
            var a = this.getView().getModel("PFoData").sServiceUrl;
            var s = a + "/UP_PFG_ATTACHSet(Pernr='" + i + "',ReqId='" + t + "',FileName='SANCTION_LETTER.PDF')/$value";
            window.open(s)
        },
        getPensionDetails: function(e, i) {
            var a = "";
            this.getView().getModel("PFoData").read("/emp_detailsSet(Pernr='" + e + "',RequestId='" + a + "',OtherPernr='" + i + "')", {
                urlParameters: {
                    $expand: "headertolwp,pg_loan_asso"
                },
                success: function(e, i) {
                    if (!e.Flag1) {
                        e.Flag1 = false
                    }
                    if (!e.Flag2) {
                        e.Flag2 = false
                    }
                    if (!e.Flag3) {
                        e.Flag3 = false
                    }
                    if (!e.Flag4) {
                        e.Flag4 = false
                    }
                    if (!e.ResignDate) {
                        e.ResignDate = null
                    }
                    var a = sap.ui.core.format.DateFormat.getDateTimeInstance({
                        pattern: "dd.MM.YYYY"
                    });
                    var s = a.format(new Date);
                    var r = this.getView().getModel("oGlobalModel").getProperty("/RetirementDate");
                    V = new t(e);
                    this.getView().setModel(V, "PfLocalMDL");
                    V.setDefaultBindingMode("TwoWay");
                    this.getView().byId("idAppDate").setText("Date:" + s);
                    this.getView().getModel("PfLocalMDL").setProperty("/Cadre", e.ScaleDesig + "(" + e.Cadre + ")");
                    this.getView().byId("idBranch").setText("Branch:" + e.BranchText + "(" + e.DepBranchOffice + ")");
                    this.getView().getModel("PfLocalMDL").setProperty("/Pernr", Number(e.Pernr).toString());
                    this.getView().getModel("PfLocalMDL").setProperty("/PanNo", e.PanNo);
                    if (e.ResignDate) {
                        this.getView().byId("idSub1").setVisible(true);
                        this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
                        this.getView().byId("idPrevious").setVisible(true);
                        this.getView().byId("idNext").setVisible(true)
                    }
                    this.RequestId = e.RequestId;
                    if (e.pg_loan_asso.results.length > 0) {
                        this.getView().getModel("oLoansModel").setData(e.pg_loan_asso)
                    }
                    if (e.headertolwp.results.length > 0) {
                        this.getView().getModel("oLOPModel").setData(e.headertolwp)
                    }
                    var o = [];
                    var l = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                    o.push(l);
                    this.getView().getModel("PFoData").read("/emp_detailsSet", {
                        filters: o,
                        success: function(e, t) {
                            var i = new sap.ui.model.json.JSONModel(e.results);
                            this.getView().setModel(i, "oClaimHistoryModel")
                        }
                        .bind(this),
                        error: function(e, t) {}
                    });
                    var n = new sap.ui.model.json.JSONModel([]);
                    this.getView().byId("UploadCollection").setModel(n);
                    this.getView().setModel(n, "AttachModel");
                    this.getView().getModel("PFoData").read("/UP_PFG_ATTACHSet", {
                        filters: o,
                        success: function(e, t) {
                            this.getView().getModel("AttachModel").setData(e.results)
                        }
                        .bind(this),
                        error: function(e, t) {}
                    })
                }
                .bind(this),
                error: function(e, t) {
                    var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    var a = JSON.parse(e.responseText).error.message.value;
                    sap.m.MessageBox.error(a, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    })
                }
                .bind(this)
            })
        },
        _EmptyModel: function(e) {
            return [{
                LoansAdvAg: "",
                Comments: "",
                Branch: "",
                PresentBal: "",
                Account: ""
            }]
        },
        _onInitAppData: function(e) {
            var i = this._EmptyModel()
              , a = new t;
            a.setData(i);
            this.getView().byId("idLoansTable").setModel(a, "oLoansModel")
        },
        _onAddTabRow: function(e) {
            var a = this._EmptyModel(), s = [], r = this.getView().byId("idLoansTable").getModel("oLoansModel").getData(), o = new t, l;
            s = r.filter(function(e, t, i) {
                return e.Account == ""
            });
            if (s.length) {
                l = "Please enter the Empty Row to add new Row!";
                i.warning(l)
            } else {
                r.push(a[0])
            }
            o.setData(r);
            this.getView().byId("idLoansTable").setModel(o, "oLoansModel")
        },
        _onDeleteTabrow: function(e) {
            var i = [], a = [], s = new t, r, o, l = [], n = [];
            a = this.getView().byId("idLoansTable").getSelectedContextPaths();
            i = this.getView().byId("idLoansTable").getModel("oLoansModel").getData();
            for (r = 0; r < a.length; r++) {
                n = i.filter(function(e, t, i) {
                    return t == parseInt(a[r].slice(1))
                });
                l.push(n[0])
            }
            for (o = 0; o < l.length; o++) {
                i = i.filter(function(e, t, i) {
                    return e.Account !== l[o].Account
                })
            }
            s.setData(i);
            this.getView().byId("idLoansTable").setModel(s, "oLoansModel")
        },
        onActionType: function(e) {
            var t = e.getParameters().newValue
              , i = e.getSource().getBindingContext("oLoansModel").getPath()
              , a = i.split("/")[1];
            if (t) {
                e.getSource().setValueState()
            }
            this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(i + "/Comments", "");
            this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(i + "/Branch", "");
            this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(i + "/PresentBal", "");
            this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(i + "/Account", "");
            if (t == "OTHERS IF ANY") {
                this.getView().byId("Desc").setVisible(true);
                this.getView().byId("idLoansTable").getItems()[Number(a)].getCells()[1].setEditable(true)
            }
        },
        handleBranchSet: function(e) {
            var t = e.getSource().getBindingContext("oLoansModel").getPath();
            this.theTokenInput = this.getView().byId(e.getParameter("id"));
            this.aKeys = ["Zbbranch"];
            this.aDescr = ["ZbranchText"];
            var i = new h({
                basicSearchText: "",
                title: "Select branch",
                supportMultiselect: false,
                supportRanges: false,
                supportRangesOnly: false,
                key: this.aKeys[0],
                descriptionKey: this.aDescr[0],
                stretch: sap.ui.Device.system.phone,
                ok: function(e) {
                    b.theTokenInput.setValue(e.getParameters("tokens").tokens[0].getProperty("key"));
                    b.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(t + "/Branch", e.getParameters("tokens").tokens[0].getProperty("key"));
                    i.close()
                },
                cancel: function(e) {
                    i.close()
                },
                afterClose: function() {
                    i.destroy()
                }
            });
            var a = new sap.ui.model.json.JSONModel;
            a.setData({
                cols: [{
                    label: "Branch Type",
                    template: "Zbbranch"
                }, {
                    label: "Branch Name",
                    template: "ZbranchText"
                }]
            });
            i.getTable().setModel(a, "columns");
            i.getTable().setModel(this.getOwnerComponent().getModel());
            if (i.getTable().bindRows) {
                i.getTable().bindRows("/ZhrSrchBranchSet", null, null)
            }
            var s = new sap.ui.comp.filterbar.FilterBar({
                advancedMode: true,
                filterBarExpanded: false,
                showGoOnFB: false,
                searchEnabled: true,
                showFilterConfiguration: false,
                useToolbar: true
            });
            if (s.setBasicSearch) {
                s.setBasicSearch(new sap.m.SearchField({
                    showSearchButton: true,
                    placeholder: "Enter Branch",
                    liveChange: function(e) {
                        var t = e.getParameters().newValue;
                        if (isNaN(t)) {
                            var a = new sap.ui.model.Filter("ZbranchText","Contains",e.getSource().getValue().toUpperCase())
                        } else {
                            var a = new sap.ui.model.Filter("Zbbranch","Contains",e.getSource().getValue())
                        }
                        var s = i.getTable().getBinding("rows");
                        var r = new g([a],false);
                        s.filter([r])
                    }
                }))
            }
            i.setFilterBar(s);
            i.open();
            i.update()
        },
        onAfterRendering: function() {
            this.getView().byId("idDob").setMaxDate(new Date);
            this.getView().byId("idDeath").setMaxDate(new Date);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false);
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                var t = e.substring(2, 7)
            } else {
                var t = "25591"
            }
            for (var i = 1; i < 5; i++) {
                var a = "idSub" + i;
                this.getView().byId(a).setVisible(false)
            }
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().byId("idSub1").setVisible(true);
            this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
            this.getView().byId("idPrevious").setVisible(false);
            this.getView().byId("idNext").setVisible(true);
            var s = "";
            this.getPensionDetails(t, s)
        },
        onPressSelfUser: function() {
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                var t = e.substring(2, 7)
            } else {
                var t = "10331"
            }
            var i = "";
            this.getPensionDetails(t, i)
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(false);
            this.getView().byId("idExitFull").setVisible(true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        },
        onPressNext: function() {
            var e = this.getView().byId("idGratuitySection").getSelectedSubSection();
            this.getView().byId(e).setVisible(false);
            var t = Number(e.substring(5, 6)) + 1;
            if (t === 2) {
                this.getView().byId("idPrevious").setVisible(true);
                this.getView().byId("idNext").setVisible(true);
                var i = "idSub" + t;
                this.getView().byId(i).setVisible(true);
                var e = this.getView().byId("idGratuitySection").setSelectedSubSection(i);
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            }
            if (t === 4) {
                this.getView().byId("idNext").setVisible(false);
                this.getView().byId("idSubmit").setVisible(true);
                this.getView().byId("idSave").setVisible(true);
                this.getView().byId("idCancel").setVisible(true);
                var i = "idSub" + t;
                this.getView().byId(i).setVisible(true);
                var e = this.getView().byId("idGratuitySection").setSelectedSubSection(i)
            } else {
                var i = "idSub" + t;
                this.getView().byId(i).setVisible(true);
                var e = this.getView().byId("idGratuitySection").setSelectedSubSection(i);
                this.getView().byId("idNext").setVisible(true);
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            }
        },
        onPressPrevious: function() {
            this.getView().byId("idNext").setVisible(true);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            var e = this.getView().byId("idGratuitySection").getSelectedSubSection();
            this.getView().byId(e).setVisible(false);
            var t = Number(e.substring(5, 6)) - 1;
            if (t === 1) {
                this.getView().byId("idPrevious").setVisible(false);
                var i = "idSub" + t;
                this.getView().byId(i).setVisible(true);
                var e = this.getView().byId("idGratuitySection").setSelectedSubSection(i)
            } else {
                var i = "idSub" + t;
                this.getView().byId(i).setVisible(true);
                var e = this.getView().byId("idGratuitySection").setSelectedSubSection(i);
                this.getView().byId("idPrevious").setVisible(true)
            }
        },
        submitAttachments: function() {
            var e = this.getView().byId("UploadCollection").getModel().getData();
            var t = this.getView().getModel("PFoData");
            if (e.length > 0) {
                for (var i in e) {
                    e[i].ApproverLevel = "R";
                    this.slug = this.RequestId + "|" + e[i].Pernr + "|" + e[i].FileName + "|" + this.Type + "|" + "R";
                    var a = {
                        "x-csrf-token": t.getSecurityToken(),
                        slug: this.slug
                    };
                    jQuery.ajax({
                        type: "POST",
                        url: t.sServiceUrl + "/UP_PFG_ATTACHSet",
                        headers: a,
                        cache: false,
                        contentType: false,
                        processData: false,
                        data: e[i],
                        async: true,
                        success: function(e, t) {
                            var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                            var a = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");
                            var s = [];
                            var r = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,a);
                            s.push(r);
                            this.getView().getModel("PFoData").read("/emp_detailsSet", {
                                filters: s,
                                success: function(e, t) {
                                    var i = new sap.ui.model.json.JSONModel(e.results);
                                    this.getView().setModel(i, "oClaimHistoryModel")
                                }
                                .bind(this),
                                error: function(e, t) {}
                            })
                        }
                        .bind(this),
                        error: function(e, t) {
                            var e = e
                        }
                    })
                }
            }
        },
        onChange: function(e) {
            var t = this.getView().getModel("PFoData");
            var i = t.getData();
            var a = e.getSource();
            var s = e.getParameter("files")[0] && e.getParameter("files")[0];
            t.refreshSecurityToken();
            var r = new d({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            a.addHeaderParameter(r);
            var o = [];
            o.push(e.getParameters().files[0]);
            var l = r.getProperty("value");
            var n = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyyMMddHHmmss"
            });
            var g = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");
            var u = "PF" + g + n.format(new Date);
            o[0].Pernr = g;
            o[0].ReqId = u;
            o[0].CreateDate = o[0].lastModifiedDate;
            o[0].FileName = o[0].name;
            o[0].Size = o[0].size;
            o[0].MimeType = o[0].type;
            o[0].AppName = o[0].name;
            o[0].Value = this.oUser;
            var h = JSON.parse(JSON.stringify(o));
            var c = this.getView().getModel("AttachModel").getData();
            c.push(o[0])
        },
        onFileDeleted: function(e) {
            this.deleteItemById(e.getParameter("documentId"))
        },
        onStartUpload: function(e) {
            var t = this.getView().byId("UploadCollection");
            var i = t.getItems().length;
            var a = i + " file(s)";
            if (i > 0) {
                t.upload()
            }
        },
        onBeforeUploadStarts: function(e) {
            var t = new d({
                name: "slug",
                value: e.getParameter("fileName")
            });
            e.getParameters().addHeaderParameter(t)
        },
        onUploadComplete: function(e) {
            var t = e.getParameter("files")[0].fileName;
            var i = this.getView().byId("UploadCollection");
            for (var a = 0; a < i.getItems().length; a++) {
                if (i.getItems()[a].getFileName() === sUploadedFileName) {
                    i.removeItem(i.getItems()[a]);
                    break
                }
            }
        },
        onSelectChange: function(e) {
            var t = this.getView().byId("UploadCollection");
            t.setShowSeparators(e.getParameters().selectedItem.getProperty("key"))
        },
        onLoanBalanceChange: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                var a = "Enter a numeric Value";
                sap.m.MessageBox.error(a, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                });
                e.getSource().setValue(" ");
                e.getSource().setValueState("Error")
            } else {
                e.getSource().setValueState("None")
            }
            e.getSource().setValue(parseFloat(t).toFixed(2).toString())
        },
        onBillBalanceChange: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                var a = "Enter a numeric Value";
                sap.m.MessageBox.error(a, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                });
                e.getSource().setValueState("Error")
            } else {
                e.getSource().setValueState("None")
            }
            e.getSource().setValue(parseFloat(t).toFixed(2).toString())
        },
        refreshData: function() {
            this.getView().byId("idLoansTable").getModel("oLoansModel").setData([]);
            b.getView().getModel("LOPModel").setData([]);
            b.getView().byId("idComboExit").setSelectedKey("");
            for (var e = 1; e < 5; e++) {
                var t = "idSub" + e;
                b.getView().byId(t).setVisible(false)
            }
            b.getView().byId("idSubmit").setVisible(false);
            b.getView().byId("idSave").setVisible(false);
            b.getView().byId("idCancel").setVisible(false);
            b.getView().byId("idSub1").setVisible(true);
            b.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
            b.getView().byId("idPrevious").setVisible(false);
            b.getView().byId("idNext").setVisible(true);
            b.getView().getModel("AttachmentModel").setData([]);
            b.getView().byId("UploadCollection").removeAllItems()
        },
        validateAttachments: function() {
            var e = this.getView().byId("UploadCollection");
            var t = e.getItems().length;
            if (t < 1) {
                var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                var s = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var r = "Please attach all the required documents to submit the request";
                i.error(r, {
                    styleClass: a ? "sapUiSizeCompact" : ""
                });
                return false
            }
            return true
        },
        onPressSave: function() {
            if (this.validateLoans() && this.validateLOP()) {
                this.Type = "D";
                this.onCreateRequest()
            }
        },
        onPressSubmit: function() {
            this.Type = "S";
            if (this.validateForm()) {
                this.onCreateRequest()
            }
        },
        validateData: function() {
            var e = false;
            var t = this.getView().byId("idRG").getSelectedIndex();
            if (t == 1) {
                var i;
                i = ["idNameApp", "idDob", "idRCombo", "idDeath"];
                i.every(function(t) {
                    if (b.getView().byId(t).getValue() == null || b.getView().byId(t).getValue() == "") {
                        b.getView().byId(t).setValueState("Error");
                        var i = "Please enter all the mandatory fields to submit the request";
                        var a = !!b.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(i, {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        });
                        e = true;
                        return false
                    }
                });
                if (!e) {
                    return true
                }
            } else {
                return true
            }
        },
        validateForm: function() {
            if (this.validateLoans() && this.validateLOP() && this.validateData()) {
                if (!this.getView().byId("idFlag1").getSelected()) {
                    this.getView().byId("idFlag1").setValueState("Error");
                    var e = "Please Select declaration checkbox to submit the request";
                    sap.m.MessageBox.error(e);
                    return false
                } else {
                    return true
                }
            }
        },
        onChangedeclaration: function() {
            if (!this.getView().byId("idFlag1").getSelected()) {
                this.getView().byId("idFlag1").setValueState("None")
            } else {
                this.getView().byId("idFlag1").setValueState("None")
            }
        },
        onchangeFlag2: function() {
            if (!this.getView().byId("idFlag2").getSelected()) {
                this.getView().byId("idFlag2").setValueState("None")
            } else {
                this.getView().byId("idFlag2").setValueState("None")
            }
        },
        onChangeInput: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        validateLoans: function() {
            var e = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var t = this.getView().byId("idLoansTable").getItems();
            var i = false;
            if (t.length > 0) {
                for (var a = 0; a < t.length; a++) {
                    var s = t[a].getBindingContext("oLoansModel").getObject();
                    [s.LoansAdvAg, s.Branch, s.PresentBal, s.Account].every(function(r) {
                        if (r == null || r == "") {
                            switch (r) {
                            case s.LoansAdvAg:
                                t[a].getCells()[0].setValueState("Error");
                                var o = "Please Select the type of Loan/Advance";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                i = true;
                                return false;
                            case s.Branch:
                                t[a].getCells()[1].setValueState("Error");
                                var o = "Please Select the Branch";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                i = true;
                                return false;
                            case s.PresentBal:
                                t[a].getCells()[2].setValueState("Error");
                                var o = "Please Enter the Present balance amount";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                i = true;
                                return false;
                            case s.Account:
                                t[a].getCells()[3].setValueState("Error");
                                var o = "Please Enter the Account No.";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                i = true;
                                return false
                            }
                        } else {
                            return true
                        }
                    });
                    if (!i) {
                        return true
                    }
                }
            } else {
                return true
            }
        },
        validateLOP: function() {
            var e = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var t = false;
            var i = this.getView().byId("idLOPTable").getItems();
            if (i.length > 0) {
                for (var a = 0; a < i.length; a++) {
                    var s = i[a].getBindingContext("LOPModel").getObject();
                    [s.Type, s.Begda, s.Endda].every(function(r) {
                        if (r == null || r == "") {
                            switch (r) {
                            case s.Type:
                                i[a].getCells()[0].setValueState("Error");
                                var o = "Please Select the type(LWP/Suspension)";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false;
                            case s.Begda:
                                i[a].getCells()[1].setValueState("Error");
                                var o = "Please Select the Start date";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false;
                            case s.Endda:
                                i[a].getCells()[2].setValueState("Error");
                                var o = "Please Enter the End date";
                                sap.m.MessageBox.error(o, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false
                            }
                        } else {
                            return true
                        }
                    });
                    if (!t) {
                        return true
                    }
                }
            } else {
                return true
            }
        },
        onChangeInput: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        onPanChange: function(e) {
            var t = e.getSource();
            t.setValue(t.getValue().toUpperCase());
            var i = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;
            if (t.getValue().toUpperCase()) {
                this.getView().byId("idPan").setValueState("None");
                return true
            } else {
                this.getView().byId("idPan").setValueState("Error");
                this.getView().byId("idPan").setValueStateText("Enter Valid PAN Number");
                return false
            }
        },
        onPressPreview: function() {
            this.Type = "P";
            this.onCreateRequest()
        },
        onCreateRequest: function() {
            var e = [];
            var t = this.getView().getModel("PfLocalMDL");
            var i = new sap.ui.model.json.JSONModel;
            var a = t.getJSON();
            i.setJSON(a);
            i.oData.RequestType = this.Type;
            var s = this.getView().getModel("PfLocalMDL").getProperty("/Pernr");
            i.oData.Pernr = s;
            if (!this.RequestId) {
                var r = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "yyyyMMddHHmmss"
                });
                this.RequestId = "PF" + r.format(new Date) + s
            }
            i.oData.RequestId = this.RequestId;
            i.oData.Dos = new Date(i.oData.Dos);
            i.oData.ResignDate = new Date(i.oData.ResignDate);
            i.oData.ApplicantType = this.getView().byId("idRG").getSelectedButton().getText();
            var o = t.getProperty("/ResignDate");
            i.oData.RequestType = this.Type;
            e = this.getView().byId("idLoansTable").getModel("oLoansModel").getData();
            i.oData.pg_loan_asso = e;
            var l = new sap.ui.model.json.JSONModel;
            var n = this.getView().getModel("LOPModel").getJSON();
            l.setJSON(n);
            i.oData.headertolwp = l.oData;
            for (let e = 0; e < i.oData.headertolwp.length; e++) {
                i.oData.headertolwp[e].Begda = this.dateForSap(i.oData.headertolwp[e].Begda);
                i.oData.headertolwp[e].Endda = this.dateForSap(i.oData.headertolwp[e].Endda)
            }
            var d = this.getView().byId("idRG").getSelectedIndex();
            if (d == 1) {
                i.oData.ApplicantDob = this.dateForSap(this.getView().byId("idDob").getDateValue());
                i.oData.DeathDate = this.dateForSap(this.getView().byId("idDeath").getDateValue())
            }
            var g = new sap.m.BusyDialog;
            g.open();
            this.getView().getModel("PFoData").create("/emp_detailsSet", i.oData, {
                success: function(e, t) {
                    g.close();
                    var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    if (this.Type === "S") {
                        this.refreshData();
                        var a = [];
                        var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                        a.push(s);
                        this.getView().getModel("PFoData").read("/emp_detailsSet", {
                            filters: a,
                            success: function(e, t) {
                                var i = new sap.ui.model.json.JSONModel(e.results);
                                this.getView().setModel(i, "oClaimHistoryModel")
                            }
                            .bind(this),
                            error: function(e, t) {}
                        });
                        sap.m.MessageBox.success("PF/Gratuity Application with id " + this.RequestId + " has been successfully submitted", {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        })
                    } else if (this.Type === "D") {
                        sap.m.MessageBox.success("All the information you have entered has been successfully saved", {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        })
                    }
                    if (this.Type !== "P") {
                        this.submitAttachments()
                    }
                    if (this.Type === "P") {
                        var r = new sap.m.PDFViewer;
                        var o = this.getView().getModel("PFoData").sServiceUrl;
                        var l = o + "/AttachmentSet(Pernr='',RequestId='" + this.RequestId + "')/$value";
                        r.setSource(l);
                        r.setTitle("Pension Application");
                        r.open()
                    }
                }
                .bind(this),
                error: function(e) {
                    g.close();
                    var t = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    var i = JSON.parse(e.responseText).error.message.value;
                    sap.m.MessageBox.error(i, {
                        styleClass: t ? "sapUiSizeCompact" : ""
                    })
                }
                .bind(this)
            })
        },
        dateForSap: function(e) {
            var t = new Date(e);
            var i = t.getUTCHours();
            var a = t.getUTCMinutes() + 1;
            var s = t.getUTCSeconds() + 1;
            var r = "";
            var o = "";
            var l = "";
            var n = "";
            var d = "";
            var g = "";
            o = t.getFullYear();
            l = t.getMonth();
            n = t.getDate();
            if (l < 10) {
                d = +l + 1;
                if (d < 10) {
                    d = "0" + d
                }
            } else
                d = "" + (+l + 1);
            if (n < 10)
                g = "0" + n;
            else
                g = "" + n;
            r = o + "-" + d + "-" + g;
            var u = r + "T" + i + ":" + a + ":" + s;
            return u
        },
        onPressCancel: function() {
            this.refreshData()
        },
        onAddLOPItem: function(e) {
            var t = this.getView().getModel("LOPModel").getData();
            if (t === undefined) {
                this.getView().getModel("LOPModel").setData([])
            }
            t.push({
                Type: "",
                Begda: null,
                Endda: null,
                NoDays: ""
            });
            this.getView().getModel("LOPModel").setData(t);
            if (t.length === 15) {
                this.getView().byId("idLOPAdd").setEnabled(false)
            }
        },
        onDeleteLOPItem: function(e) {
            var t = this.getView().byId("idLOPTable").getSelectedItem().getBindingContext("LOPModel").getPath().split("/")[1];
            var i = this.getView().getModel("LOPModel");
            var a = i.getData();
            a.splice(t, 1);
            for (var s = 0; s < a.length; s++) {
                a[s].SrNo = s + 1
            }
            this.getView().getModel("LOPModel").setData(a);
            this.getView().byId("idLOPTable").getSelectedItem().setSelected(false)
        },
        onChangeSection: function(e) {
            var t = e.getParameters().section.getTitle();
            if (t == "Claim History") {
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idNext").setVisible(false);
                this.getView().byId("idPrevious").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            } else {
                for (var i = 1; i < 5; i++) {
                    var a = "idSub" + i;
                    this.getView().byId(a).setVisible(false)
                }
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false);
                this.getView().byId("idSub1").setVisible(true);
                this.getView().byId("idGratuitySection").setSelectedSubSection("idSub1");
                this.getView().byId("idPrevious").setVisible(true);
                this.getView().byId("idNext").setVisible(true)
            }
        },
        onChangedate: function(e) {
            var t = e.getSource().getBindingContext("LOPModel").getObject().Begda;
            var i = e.getSource().getBindingContext("LOPModel").getObject().Endda;
            if (i && t) {
                if (i < t) {
                    sap.m.MessageBox.show("End date should be greater than Start date");
                    e.getSource().setValueState("Error")
                } else {
                    e.getSource().setValueState("None");
                    var a = new Date(t);
                    var s = new Date(i);
                    var r = 1e3 * 60 * 60 * 24;
                    var o = s.getTime() - a.getTime();
                    var l = Math.round(o / r);
                    if (isNaN(l) === true) {
                        var n = 0
                    } else {
                        var n = l + 1
                    }
                    this.path = e.getSource().getBindingContext("LOPModel").getPath();
                    if (l.toString().includes("-") === true) {
                        this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", n.toString())
                    } else {
                        this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", n.toString())
                    }
                }
            }
        }
    })
});
sap.ui.predefine("zterminalreq/controller/Pension.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator"], function(e, o, t, n, i, s, a, l, r, p, g, P) {
    "use strict";
    var c, m, d, y;
    return e.extend("zterminalreq.controller.Pension", {
        onInit: function() {
            c = this;
            m = new o([]);
            this.getView().setModel(m, "PensionLocalMDL");
            m.setSizeLimit("10000");
            this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", true);
            this.getView().getModel("PensionLocalMDL").setProperty("/DetailsVisible", false);
            this.getView().getModel("PensionLocalMDL").setProperty("/MonthyrVisible", false);
            this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", false);
            this.getView().getModel("PensionLocalMDL").setProperty("/onProbation", false);
            var e = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(e, "oClaimHistoryModel");
            var t = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(t, "oPayDetailsModel");
            var n = new sap.ui.model.json.JSONModel({
                PensionTypes: [{
                    PensionType: ""
                }, {
                    PensionType: "SuperAnnuation"
                }, {
                    PensionType: "VRS"
                }, {
                    PensionType: "Resignation"
                }, {
                    PensionType: "Compulsory Retirement Service"
                }, {
                    PensionType: "Provisional Pension"
                }, {
                    PensionType: "Compassionate Allowance"
                }, {
                    PensionType: "Ex-Gratia"
                }, {
                    PensionType: "Family Pension"
                }, {
                    PensionType: "Deceased Employee pension"
                }]
            });
            this.getView().setModel(n, "oPensionTypeModel");
            var i = new sap.ui.model.json.JSONModel;
            i.setData([]);
            this.getView().setModel(i, "AttachmentModel");
            this.getOwnerComponent().getRouter().getRoute("Pension").attachPatternMatched(this._onObjectMatched, this)
        },
        _onObjectMatched: function() {
            this.getView().byId("idPensionType").setSelectedKey("")
        },
        onChangeRetirementDate: function(e) {
            this.getView().getModel("oGlobalModel").setProperty("/RetirementDate", e.getSource().getDateValue())
        },
        onPressApply: function() {
            var e;
            var o = this.getView().byId("idPensionType").getSelectedKey();
            this.getView().getModel("oGlobalModel").setProperty("/PensionType", o);
            if (o) {
                switch (o) {
                case "Compulsory Retirement Service":
                    e = "CRS Pension Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "CRS Pension Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "SuperAnnuation":
                    e = "SuperAnnuation Pension Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "SuperAnnuation Pension Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "VRS":
                    e = "VRS Pension Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "VRS Pension Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "Resignation":
                    e = "Resignation Pension Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "Resignation Pension Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "Provisional Pension":
                    e = "Provisional Pension Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "Provisional Pension Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "Compassionate Allowance":
                    e = "Compassionate Allowance Application";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "Compassionate Allowance Application");
                    this.getOwnerComponent().getRouter().navTo("crsPension");
                    break;
                case "Invalid Pension":
                    localStorage.setItem("PensionType", o);
                    this.getOwnerComponent().getRouter().navTo("invalidPension");
                    break;
                case "Family Pension":
                    e = "Application for conversion to Family Pension";
                    localStorage.setItem("PensionType", o);
                    localStorage.setItem("PageName", e);
                    this.getView().getModel("oGlobalModel").setProperty("/PageName", "Application for conversion to Family Pension");
                    this.getOwnerComponent().getRouter().navTo("familyPension");
                    break;
                case "Deceased Employee pension":
                    localStorage.setItem("PensionType", o);
                    this.getOwnerComponent().getRouter().navTo("deceasedPension");
                    break;
                default:
                }
            } else {
                sap.m.MessageBox.error("Please select Pension Type to proceed")
            }
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", false);
            this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().getModel("PensionLocalMDL").setProperty("/fullScreen", true);
            this.getView().getModel("PensionLocalMDL").setProperty("/exitFullScreen", false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        }
    })
});
sap.ui.predefine("zterminalreq/controller/RetireeCom.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "sap/ui/comp/valuehelpdialog/ValueHelpDialog", "zterminalreq/model/formatter"], function(e, t, a, r, i, o, s, n, l, d, u, c, g, m) {
    "use strict";
    var h, p, f, v, w, S, M, y;
    return e.extend("zterminalreq.controller.RetireeCom", {
        onInit: function() {
            h = this;
            this.getOwnerComponent().getRouter().getRoute("RetireeCom").attachPatternMatched(this._onObjectMatched, this)
        },
        _onObjectMatched: function() {
            this.getView().byId("idExitFull").setVisible(false);
            v = new sap.ui.model.json.JSONModel;
            v.setData([]);
            this.getView().setModel(v, "AttachModel");
            p = new sap.ui.model.json.JSONModel;
            h.getView().setModel(p, "oDataModel");
            p.setDefaultBindingMode("TwoWay");
            f = new sap.ui.model.json.JSONModel;
            h.getView().setModel(f, "oHistoryModel");
            f.setDefaultBindingMode("TwoWay");
            S = "";
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                if (e !== "DEFAULT_USER") {
                    w = e.substring(2, 7)
                } else {
                    w = "25591"
                }
            } else {
                w = "25591"
            }
            h.oDataFetch(w, S)
        },
        oDataFetch: function(e, t) {
            if (t) {
                e = t
            }
            sap.ui.core.BusyIndicator.show(0);
            var a = this.getOwnerComponent().getModel("RetireeComData");
            a.read("/CommutationSet(Reqid='',Pernr='" + e + "')", {
                urlParameters: {
                    $expand: "Attachments"
                },
                success: h.getDetailsSuccess,
                error: h._fBackEndInvocationError
            })
        },
        getDetailsSuccess: function(e) {
            sap.ui.core.BusyIndicator.hide();
            h.getView().getModel("oDataModel").setData(e);
            var t = h.getView().getModel("oDataModel").getProperty("/Pernr");
            var a = t.substring(3, 8);
            h.getView().getModel("oDataModel").setProperty("/Pernr", a)
        },
        onChangeSection: function(e) {
            var t = e.getParameters().section._sInternalTitle;
            if (t == "Retiree Commutation" || t == "RETIREE COMMUTATION") {
                this.getView().byId("idSubmit").setVisible(true);
                h.oDataFetch()
            }
            if (t == "Claim History" || t == "CLAIM HISTORY") {
                this.getView().byId("idSubmit").setVisible(false);
                if (S) {
                    w = S
                }
                var a = [];
                a.push(new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,w));
                var r = this.getOwnerComponent().getModel("RetireeComData");
                sap.ui.core.BusyIndicator.show(0);
                r.read("/CommutationSet()", {
                    filters: a,
                    success: this._fGetClaimHisTSuccess,
                    error: this._fBackEndInvocationError
                })
            }
        },
        _fGetClaimHisTSuccess: function(e) {
            sap.ui.core.BusyIndicator.hide();
            h.getView().getModel("oHistoryModel").setData(e.results);
            h.getView().getModel("oHistoryModel").updateBindings()
        },
        onAttachmentPress: function(e) {
            var t = e.getParameter("files")[0] && e.getParameter("files")[0];
            e.getSource().removeAllItems();
            var a = e.getSource();
            var r = new sap.m.UploadCollectionParameter({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            a.addHeaderParameter(r);
            sap.m.MessageToast.show("File Selected");
            h = this;
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        handleFileSelect: function(e) {
            var t;
            var a = [];
            var r = 0;
            var i = e.getParameters().files;
            for (var o = 0; o < i.length; o++) {
                var s = i[o];
                var n = new FileReader;
                var l = s.name;
                var d = s.type;
                t = d;
                n.onload = function(e) {
                    var r;
                    if (!e) {
                        r = n.content
                    } else {
                        r = e.target.result
                    }
                    var i = btoa(r);
                    var o = {
                        Reqid: y,
                        Pernr: w,
                        FileName: l.toString(),
                        MimeType: t.toString(),
                        Value: i
                    };
                    a.push(o);
                    p.oData.Attachments.results.push(o)
                }
                ;
                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function(e) {
                        var t = "";
                        var a = this;
                        var r = new FileReader;
                        r.onload = function(e) {
                            var i = new Uint8Array(r.result);
                            var o = i.byteLength;
                            for (var s = 0; s < o; s++) {
                                t += String.fromCharCode(i[s])
                            }
                            a.content = t;
                            $(a).trigger("onload")
                        }
                        ;
                        r.readAsArrayBuffer(e)
                    }
                }
                n.readAsBinaryString(s);
                r = r + 1
            }
        },
        onAttachItemOpen: function(e) {
            var t = e.getSource().getBindingContext("AttachModel").getObject();
            var a = t.__metadata.media_src;
            var r = a.substring(a.indexOf("/sap/"), a.length);
            window.open(r)
        },
        onDeleteFileItem: function(e) {
            if (p.oData.Attachments.results.length > 0) {
                for (var t = 0; t < p.oData.Attachments.results.length; t++) {
                    if (p.oData.Attachments.results[t].FileName == e.getSource().getFileName()) {
                        p.oData.Attachments.results.splice(t, 1)
                    }
                }
            }
            p.refresh();
            p.updateBindings()
        },
        onChangeFraction: function(e) {
            var t = this.getView().getModel("oDataModel").getProperty("/Fraction1");
            var a = this.getView().getModel("oDataModel").getProperty("/Fraction2");
            if (isNaN(t)) {
                this.getView().byId("idNumerator").setValueState("Error");
                var r = "Please enter a valid number in the numerator";
                var i = !!h.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(r, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                })
            } else {
                if (isNaN(a)) {
                    this.getView().byId("idDenominator").setValueState("Error");
                    var r = "Please enter a valid number in the denominator";
                    var i = !!h.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(r, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    })
                } else {
                    if (t && a) {
                        if (Math.abs(t / a) > 1 / 3) {
                            this.getView().byId("idNumerator").setValueState("Error");
                            this.getView().byId("idDenominator").setValueState("Error");
                            var r = "Commuted pension can't exceed 1/3 rd of the total pension.";
                            var i = !!h.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.error(r, {
                                styleClass: i ? "sapUiSizeCompact" : ""
                            })
                        } else {
                            this.getView().byId("idNumerator").setValueState("None");
                            this.getView().byId("idDenominator").setValueState("None")
                        }
                    }
                }
            }
        },
        dateForSap: function(e) {
            if (e !== undefined) {
                var t = new Date(e);
                if (t.getFullYear() !== 1970) {
                    var a = new Date(t);
                    var r = a.getUTCHours();
                    var i = a.getUTCMinutes() + 1;
                    var o = a.getUTCSeconds() + 1;
                    var s = "";
                    var n = "";
                    var l = "";
                    var d = "";
                    var u = "";
                    var c = "";
                    n = a.getFullYear();
                    l = a.getMonth();
                    d = a.getDate();
                    if (l < 10) {
                        u = +l + 1;
                        if (u < 10) {
                            u = "0" + u
                        }
                    } else
                        u = "" + (+l + 1);
                    if (d < 10)
                        c = "0" + d;
                    else
                        c = "" + d;
                    s = n + "-" + u + "-" + c;
                    var g = s + "T" + r + ":" + i + ":" + o;
                    return g
                }
            }
        },
        onPressSubmit: function(e) {
            this.getView().byId("idSubmit").setEnabled(false);
            var t = this.getView().getModel("oDataModel");
            var a = new sap.ui.model.json.JSONModel;
            var r = t.getData();
            r = t.getJSON();
            a.setJSON(r);
            var i = new Date;
            var o = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyyMMddHHmmss"
            });
            var s = o.format(i);
            y = "RC" + s + w;
            a.oData.Reqid = y;
            a.oData.ReqStatus = "Pending";
            a.oData.DateOfBirth = this.dateForSap(a.oData.DateOfBirth);
            a.oData.ReqDate = this.dateForSap(a.oData.ReqDate);
            var n = this.getOwnerComponent().getModel("RetireeComData");
            n.setUseBatch(false);
            sap.ui.core.BusyIndicator.show(0);
            n.create("/CommutationSet", a.oData, {
                success: jQuery.proxy(this._fcreateSuccess, this),
                error: jQuery.proxy(this._fBackEndInvocationError, this)
            })
        },
        _fcreateSuccess: function(e, t) {
            sap.ui.core.BusyIndicator.hide();
            this.getView().byId("idSubmit").setEnabled(true);
            if (t.statusCode == "201") {
                sap.m.MessageBox.success("Request has been submitted", {
                    title: "Success",
                    actions: [a.Action.OK],
                    emphasizedAction: sap.m.MessageBox.Action.OK,
                    onClose: function(e) {
                        if (e === "OK") {}
                    }
                })
            } else {
                sap.m.MessageBox.error("Error Occured at backend", {
                    title: "Error"
                })
            }
        },
        onPressSelfUser: function() {
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                if (e !== "DEFAULT_USER") {
                    w = e.substring(2, 7)
                } else {
                    w = "25591"
                }
            } else {
                w = "25591"
            }
            var t = "";
            this.oDataFetch(w, t)
        },
        onPressSwitchUser: function(e) {
            MasterView.onPressSwitchUser(e, this, "oDataModel")
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(false);
            this.getView().byId("idExitFull").setVisible(true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        },
        _fBackEndInvocationError: function(e, t) {
            sap.ui.core.BusyIndicator.hide();
            var a;
            if (JSON.parse(e.responseText).error.innererror.errordetails.length > 0) {
                a = JSON.parse(e.responseText).error.innererror.errordetails[0].message
            } else {
                a = e.responseText
            }
            sap.m.MessageBox.error(a)
        }
    })
});
sap.ui.predefine("zterminalreq/controller/View1.controller", ["sap/ui/core/mvc/Controller"], function(e) {
    "use strict";
    return e.extend("zterminalreq.controller.View1", {
        onInit: function() {
            var e = window.location.href.split("#")[0];
            if (sap.ui.Device.system.desktop || sap.ui.Device.system.tablet) {
                this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
                this.getView().getModel("oGlobalModel").setProperty("/visible", true)
            } else if (sap.ui.Device.system.phone) {
                this.getView().getModel("oGlobalModel").setProperty("/Layout", "OneColumn");
                this.getView().getModel("oGlobalModel").setProperty("/visible", false)
            }
            if (sap.ui.Device.system.desktop && e.includes("testbomhrms.bankofmaharashtra.bank.in") || sap.ui.Device.system.desktop && e.includes("bomstaffhrms.bankofmaharashtra.bank.in")) {
                this.getView().getModel("oGlobalModel").setProperty("/visible", false)
            }
        }
    })
});
sap.ui.predefine("zterminalreq/controller/crsPension.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "zterminalreq/model/formatter"], function(e, t, a, i, o, s, r, l, n, d, g, c, h) {
    "use strict";
    var p, u, m, P, y = [], f, M, V, S, w, D;
    return e.extend("zterminalreq.controller.crsPension", {
        onInit: function() {
            p = this;
            var e = {
                Attachments: []
            };
            var a = new sap.ui.model.json.JSONModel(e);
            this.getView().setModel(a, "AttachmentModel");
            m = new t([]);
            this.getView().setModel(m, "PLocalMDL");
            m.setDefaultBindingMode("TwoWay");
            m.setSizeLimit("10000");
            this.getView().getModel("PLocalMDL").setProperty("/fullScreen", true);
            this.getView().getModel("PLocalMDL").setProperty("/DetailsVisible", false);
            this.getView().getModel("PLocalMDL").setProperty("/MonthyrVisible", false);
            this.getView().getModel("PLocalMDL").setProperty("/exitFullScreen", false);
            this.getView().getModel("PLocalMDL").setProperty("/onProbation", false);
            var i = new sap.ui.model.json.JSONModel({
                PensionTypes: [{
                    PensionType: ""
                }, {
                    PensionType: "SuperAnnuation"
                }, {
                    PensionType: "VRS"
                }, {
                    PensionType: "Resignation"
                }, {
                    PensionType: "Compulsory Retirement Service"
                }, {
                    PensionType: "Provisional Pension"
                }, {
                    PensionType: "Compassionate Allowance"
                }, {
                    PensionType: "Ex-Gratia"
                }, {
                    PensionType: "Family Pension"
                }, {
                    PensionType: "Deaseased Employee Pension"
                }]
            });
            this.getView().setModel(i, "oPensionTypeModel");
            V = new t([]);
            this.getView().setModel(V, "LOPModel");
            V.setDefaultBindingMode("TwoWay");
            D = new t([]);
            this.getView().setModel(D, "SuspModel");
            V.setDefaultBindingMode("TwoWay");
            this.getOwnerComponent().getRouter().getRoute("crsPension").attachPatternMatched(this._onObjectMatched, this);
            ["idRelation", "idGender", "idPH", "idEmpStatus", "idFamMarStatus", "idBankEmployeeSelect", "idFamilyPensionerMinorSelect", "idAge", "idNomRelation", "idAddNomGender", "idAddNomPH", "idAddNomEmpStatus", "idAddFamMarStatus", "idAddNomBankEmployeeSelect", "idAddNomFamilyPensionerMinorSelect"].forEach(function(e, t) {
                p.getView().byId(e).attachBrowserEvent("keypress", function(e) {
                    if (e.keyCode !== 13) {
                        e.preventDefault()
                    }
                })
            })
        },
        onAttachmentPress: function(e) {
            var t = e.getSource();
            var i = new sap.m.UploadCollectionParameter({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            t.addHeaderParameter(i);
            var o = e.getParameter("files")[0] && e.getParameter("files")[0];
            var s = o.name;
            var r = e.getSource().getItems();
            for (var l = 0; l < r.length; l++) {
                if (s == r[l].getFileName()) {
                    var n = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
                    a.success(n, {
                        title: "Information"
                    });
                    e.getSource().removeItem(l);
                    return
                }
            }
            y = [];
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        handleFileSelect: function(e) {
            var t;
            var a = [];
            var i = 0;
            var o = e.getParameters().files;
            for (var s = 0; s < o.length; s++) {
                var r = o[s];
                var l = new FileReader;
                var n = i;
                var d = r.name;
                var g = r.type;
                if (g === "image/jpeg") {
                    t = ".JPG"
                } else if (g === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                    t = ".xlsx"
                } else if (g === "application/kswps") {
                    t = ".PDF"
                } else {
                    t = g
                }
                l.onload = function(e) {
                    var i;
                    if (!e) {
                        i = l.content
                    } else {
                        i = e.target.result
                    }
                    var o = btoa(i);
                    var s = {
                        Linum: n.toString(),
                        Fname: d.toString(),
                        Ftype: t.toString(),
                        Fdata: o
                    };
                    a.push(s);
                    y.push(a);
                    var r = p.getView().getModel("AttachmentModel");
                    var g = r.getData();
                    g.push(s)
                }
                ;
                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function(e) {
                        var t = "";
                        var i = this;
                        var o = new FileReader;
                        o.onload = function(e) {
                            var a = new Uint8Array(o.result);
                            var s = a.byteLength;
                            for (var r = 0; r < s; r++) {
                                t += String.fromCharCode(a[r])
                            }
                            i.content = t;
                            $(i).trigger("onload")
                        }
                        ;
                        o.readAsArrayBuffer(e);
                        y.push(a)
                    }
                }
                l.readAsBinaryString(r);
                i = i + 1
            }
        },
        _onObjectMatched: function() {
            this.branch = "N";
            this.zone = "N";
            this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
            this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", true);
            for (var e = 2; e < 6; e++) {
                var t = "idPESub" + e;
                this.getView().byId("idPESub1").setVisible(true);
                this.getView().byId(t).setVisible(false)
            }
            this.getView().byId(t).setVisible(false);
            this.byId("idPensionSection").setSelectedSubSection("idPESub1");
            this.getView().getModel("PLocalMDL").setProperty("/DetailsVisible", true);
            this._fnData();
            if (this.getView().getModel("oGlobalModel").getData().PageName == "SuperAnnuation Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "VRS Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "CRS Pension Application") {
                p.getView().getModel("oGlobalModel").setProperty("/visible", true)
            } else {
                p.getView().getModel("oGlobalModel").setProperty("/visible", false)
            }
        },
        onChangeFraction: function(e) {
            var t = this.getView().getModel("PensionLocalMDL").getProperty("/PensionFraction");
            var a = this.getView().getModel("PensionLocalMDL").getProperty("/FractionPension2");
            if (isNaN(t)) {
                this.getView().byId("idNumerator").setValueState("Error");
                var i = "Please enter a valid number in the numerator";
                var o = !!p.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(i, {
                    styleClass: o ? "sapUiSizeCompact" : ""
                })
            } else {
                if (isNaN(a)) {
                    this.getView().byId("idDenominator").setValueState("Error");
                    var i = "Please enter a valid number in the denominator";
                    var o = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(i, {
                        styleClass: o ? "sapUiSizeCompact" : ""
                    })
                } else {
                    if (t && a) {
                        if (Math.abs(t / a) > 1 / 3) {
                            this.getView().byId("idNumerator").setValueState("Error");
                            this.getView().byId("idDenominator").setValueState("Error");
                            var i = "Commuted pension can't exceed 1/3 rd of the total pension.";
                            var o = !!p.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.error(i, {
                                styleClass: o ? "sapUiSizeCompact" : ""
                            })
                        } else {
                            this.getView().byId("idNumerator").setValueState("None");
                            this.getView().byId("idDenominator").setValueState("None")
                        }
                    }
                }
            }
        },
        validateFraction: function() {
            var e = this.getView().getModel("PensionLocalMDL").getProperty("/PensionFraction");
            var t = this.getView().getModel("PensionLocalMDL").getProperty("/FractionPension2");
            if (Math.abs(e / t) < 1) {
                if (Math.abs(e / t) > 1 / 3) {
                    var a = "Commuted pension can't exceed 1/3 rd of the total pension.";
                    var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(a, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    });
                    return false
                } else {
                    return true
                }
            } else {
                var a = "Please enter the fraction of pension you would like to be commuted";
                var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(a, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                });
                return false
            }
        },
        onChangeAccount: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                e.getSource().setValueState("Error");
                var a = "Please enter a valid account number";
                var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(a, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                })
            } else {
                e.getSource().setValueState("None")
            }
        },
        onChangeInput: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        validateRequest: function() {
            var e = ["idPensionAccount"];
            if (this.validateArray(e) && this.validateFraction() && this.validateLOP() && this.validateSusp() && this.validateAttachment() && this.validateDeclaration()) {
                return true
            } else {
                return false
            }
        },
        validateAttachment: function() {
            w = this.getView().getModel("AttachModel").getData().DocumentTypes;
            var e = false;
            for (var t in w) {
                switch (w[t].DocumentType) {
                case "Photograph of the Pensioner":
                    if (!w[t].FileName) {
                        var a = "Please upload Photograph of the Pensioner";
                        var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(a, {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        });
                        e = true;
                        return false
                    } else {
                        break
                    }
                case "Photograph of the Pensioner with Spouse/Family Pensioner":
                    if (!w[t].FileName) {
                        var a = "Please upload Photograph of the Pensioner with Spouse/Family Pensioner";
                        var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(a, {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        });
                        e = true;
                        return false
                    } else {
                        break
                    }
                case "Signature of Pensioner":
                    if (!w[t].FileName) {
                        var a = "Please upload Signature of the Pensioner";
                        var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(a, {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        });
                        e = true;
                        return false
                    } else {
                        break
                    }
                }
            }
            if (e) {
                return false
            } else {
                return true
            }
        },
        validateArray: function(e) {
            var t = false;
            e.every(function(e) {
                if (p.getView().byId(e).getValue() == null || p.getView().byId(e).getValue() == "") {
                    p.getView().byId(e).setValueState("Error");
                    var a = "Please enter all mandatory fields to submit the request";
                    var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(a, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    });
                    t = true;
                    return false
                }
            });
            if (!t) {
                return true
            }
        },
        validateDeclaration: function() {
            if (this.getView().byId("idDecCheckbox").getSelected()) {
                return true
            } else {
                var e = !!this.getView().$().closest(".sapUiSizeCompact").length
                  , t = "Please select the declaration check box to proceed";
                this._MessageBox(t, e);
                this.getView().byId("idDecCheckbox").setValueState("Error");
                return false
            }
        },
        onSelectCheckBox: function(e) {
            if (e.getSource().getSelected) {
                e.getSource().setValueState("None")
            }
        },
        onChangePesnionAccount: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                this.getView().byId("ididPensionAccount").setValueState("Error");
                var a = !!this.getView().$().closest(".sapUiSizeCompact").length
                  , i = "Please Enter a valid  Account Number for which monthly Pension/commutation desired";
                this._MessageBox(i, a)
            } else {
                this.getView().byId("ididPensionAccount").setValueState("None")
            }
        },
        _MessageBox: function(e, t) {
            a.error(e, {
                styleClass: t ? "sapUiSizeCompact" : ""
            })
        },
        onPressSwitchUser: function(e) {
            MasterView.onPressSwitchUser(e, this, "PLocalMDL")
        },
        getPensionDetails(e, a) {
            this.getView().getModel().read("/HeaderSet(Pernr='" + e + "',OtherPernr='" + a + "')", {
                success: function(e, a) {
                    this.getView().getModel("PLocalMDL").setProperty("/Name", e.Name);
                    this.getView().getModel("PLocalMDL").setProperty("/Cadre", e.Cadre);
                    this.getView().getModel("PLocalMDL").setProperty("/Dob", e.Dob);
                    this.getView().getModel("PLocalMDL").setProperty("/Branch", e.Branch);
                    this.getView().getModel("PLocalMDL").setProperty("/Zzone", e.Zzone);
                    this.getView().getModel("PLocalMDL").setProperty("/Pernr", Number(e.Pernr).toString());
                    var i = e.Pernr;
                    var o = [];
                    var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,i);
                    o.push(s);
                    this.getView().getModel().read("/PensionSet", {
                        filters: o,
                        success: function(e, t) {
                            var a = new sap.ui.model.json.JSONModel(e.results);
                            this.getView().setModel(a, "oHistoryModel")
                        }
                        .bind(this),
                        error: this._fBackEndInvocationError
                    });
                    this.getView().getModel().read("/PensionSet(Pernr='" + i + "',RequestId='',PensionType='" + encodeURIComponent(localStorage.getItem("PensionType")) + "')", {
                        urlParameters: {
                            $expand: "PayDetails,Attachments,LopDates,SuspensionDate"
                        },
                        success: function(e, a) {
                            u = new t(e);
                            this.getView().setModel(u, "PensionLocalMDL");
                            u.setDefaultBindingMode("TwoWay");
                            this.getView().getModel("PensionLocalMDL").setProperty("/Pernr", Number(e.Pernr).toString());
                            if (!e.PensionFraction) {
                                this.getView().getModel("PensionLocalMDL").setProperty("/PensionFraction", "")
                            }
                            if (!e.FractionPension2) {
                                this.getView().getModel("PensionLocalMDL").setProperty("/FractionPension2", "")
                            }
                            if (e.FamilyAge) {
                                this.getView().byId("idAge").setDateValue(e.FamilyAge)
                            }
                            var i = new sap.ui.model.json.JSONModel(e.PayDetails.results);
                            this.getView().setModel(i, "oPayDetailsModel");
                            i.setDefaultBindingMode("TwoWay");
                            var o = this.getView().getModel("AttachmentModel");
                            o.setData(e.Attachments.results);
                            this.getView().getModel("LOPModel").setData(e.LopDates.results);
                            this.getView().getModel("SuspModel").setData(e.SuspensionDate.results);
                            if (e.NomineeIsMinor === "Yes") {
                                this.getView().getModel("PLocalMDL").setProperty("/IsMinor", true)
                            }
                            if (e.NomineeBomEmployee === "Yes") {
                                this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", true)
                            }
                            if (e.FamilyBomEmployee === "Yes") {
                                this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", true);
                                this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", true)
                            }
                            if (e.FamilyIsMinor === "Yes") {
                                this.getView().getModel("PLocalMDL").setProperty("/ IsFamilyMinor", true);
                                this.getView().getModel("PLocalMDL").setProperty("/ AddIsFamilyMinor", true)
                            }
                            if (e.ZempCategory.toUpperCase() === "SPECIALIST") {
                                this.getView().getModel("PLocalMDL").setProperty("/Edit", true)
                            } else {
                                this.getView().getModel("PLocalMDL").setProperty("/Edit", false)
                            }
                        }
                        .bind(this),
                        error: this._fBackEndInvocationError
                    })
                }
                .bind(this),
                error: this._fBackEndInvocationError
            })
        },
        onChangeAge: function(e) {
            var t = e.getParameter("valid");
            if (!t) {
                sap.m.MessageBox.show("Enter a valid Date");
                e.getSource().setValueState("Error");
                return
            } else {
                e.getSource().setValueState("None")
            }
        },
        validateAge: function() {
            var e = this.getView().byId("idAge").getParameter("valid");
            if (!e) {
                sap.m.MessageBox.show("Enter a valid Date of birth for Family Pensioner");
                this.getView().byId("idAge").setValueState("Error");
                return false
            } else {
                this.getView().byId("idAge").setValueState("None");
                return true
            }
        },
        onChangedate: function(e) {
            var t = e.getSource().getBindingContext("LOPModel").getObject().FromDate;
            var a = e.getSource().getBindingContext("LOPModel").getObject().ToDate;
            if (a && t) {
                if (a < t) {
                    sap.m.MessageBox.show("End date should be greater than Start date");
                    e.getSource().setValueState("Error")
                } else {
                    e.getSource().setValueState("None");
                    var i = new Date(t);
                    var o = new Date(a);
                    var s = 1e3 * 60 * 60 * 24;
                    var r = o.getTime() - i.getTime();
                    var l = Math.round(r / s);
                    if (isNaN(l) === true) {
                        var n = 0
                    } else {
                        var n = l + 1
                    }
                    this.path = e.getSource().getBindingContext("LOPModel").getPath();
                    this.getView().getModel("LOPModel").setProperty(this.path + "/NoOfDays", n)
                }
            }
        },
        validateLOP: function() {
            var e = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var t = false;
            var a = this.getView().byId("idLOPTable").getItems();
            if (a.length > 0) {
                for (var i = 0; i < a.length; i++) {
                    var o = a[i].getBindingContext("LOPModel").getObject();
                    [o.FromDate, o.ToDate].every(function(s) {
                        if (s == null || s == "") {
                            switch (s) {
                            case o.FromDate:
                                a[i].getCells()[1].setValueState("Error");
                                var r = "Please Select the Start date";
                                sap.m.MessageBox.error(r, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false;
                            case o.ToDate:
                                a[i].getCells()[2].setValueState("Error");
                                var r = "Please Enter the End date";
                                sap.m.MessageBox.error(r, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false
                            }
                        } else {
                            return true
                        }
                    });
                    if (!t) {
                        return true
                    }
                }
            } else {
                return true
            }
        },
        validateSusp: function() {
            var e = !!this.getView().$().closest(".sapUiSizeCompact").length;
            var t = false;
            var a = this.getView().byId("idSuspTable").getItems();
            if (a.length > 0) {
                for (var i = 0; i < a.length; i++) {
                    var o = a[i].getBindingContext("SuspModel").getObject();
                    [o.FromDate, o.ToDate].every(function(s) {
                        if (s == null || s == "") {
                            switch (s) {
                            case o.FromDate:
                                a[i].getCells()[1].setValueState("Error");
                                var r = "Please Select the Start date";
                                sap.m.MessageBox.error(r, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false;
                            case o.ToDate:
                                a[i].getCells()[2].setValueState("Error");
                                var r = "Please Enter the End date";
                                sap.m.MessageBox.error(r, {
                                    styleClass: e ? "sapUiSizeCompact" : ""
                                });
                                t = true;
                                return false
                            }
                        } else {
                            return true
                        }
                    });
                    if (!t) {
                        return true
                    }
                }
            } else {
                return true
            }
        },
        onChangeSuspdate: function(e) {
            var t = e.getSource().getBindingContext("SuspModel").getObject().FromDate;
            var a = e.getSource().getBindingContext("SuspModel").getObject().ToDate;
            if (a && t) {
                if (a < t) {
                    sap.m.MessageBox.show("End date should be greater than Start date");
                    e.getSource().setValueState("Error")
                } else {
                    e.getSource().setValueState("None");
                    var i = new Date(t);
                    var o = new Date(a);
                    var s = 1e3 * 60 * 60 * 24;
                    var r = o.getTime() - i.getTime();
                    var l = Math.round(r / s);
                    if (isNaN(l) === true) {
                        var n = 0
                    } else {
                        var n = l + 1
                    }
                    this.path = e.getSource().getBindingContext("SuspModel").getPath();
                    this.getView().getModel("SuspModel").setProperty(this.path + "/NoofDays", n)
                }
            }
        },
        onPressCancel: function() {
            this.refreshData()
        },
        _fnData: function() {
            var e = new Date;
            this.getView().byId("idAge").setMaxDate(e);
            this.custattacharray = [];
            this.getView().getModel("oGlobalModel").setProperty("/PageName", localStorage.getItem("PageName"));
            this.branch = "N";
            this.zone = "N";
            var t = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "dd/MM/YYYY"
            });
            var e = t.format(new Date);
            this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().getModel("PLocalMDL").setProperty("/ApplicationDate", e);
            this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
            this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", true);
            for (var a = 2; a < 6; a++) {
                var i = "idPESub" + a;
                this.getView().byId(i).setVisible(false)
            }
            this.getView().byId("idPESub1").setVisible(true);
            this.byId("idPensionSection").setSelectedSubSection("idPESub1");
            this.getView().getModel("PLocalMDL").setProperty("/DetailsVisible", true);
            if (this.getView().getModel("oGlobalModel").getData().PageName == "SuperAnnuation Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "VRS Pension Application" || this.getView().getModel("oGlobalModel").getData().PageName == "CRS Pension Application") {
                p.getView().getModel("oGlobalModel").setProperty("/visible", true)
            } else {
                p.getView().getModel("oGlobalModel").setProperty("/visible", false)
            }
            if (sap.ushell) {
                var o = sap.ushell.Container.getService("UserInfo").getUser().getId();
                if (o !== "DEFAULT_USER") {
                    var s = o.substring(2, 7)
                } else {}
            }
            var r = "";
            this.getPensionDetails(s, r);
            var l = new sap.ui.model.json.JSONModel([]);
            var n = new sap.ui.model.json.JSONModel({
                DocumentTypes: [{
                    DocumentType: "Photograph of the Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Photograph of the Pensioner with Spouse/Family Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Signature of Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Signature of Family Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Signature of Gauradian(if Family Pensioner is minor)",
                    EnableDelete: false
                }, {
                    DocumentType: "Photograph of Guardian(if Family Pensioner is minor)",
                    EnableDelete: false
                }, {
                    DocumentType: "Nominee Physically Handicapped",
                    EnableDelete: false
                }, {
                    DocumentType: "Additional Nominee Physically Handicapped",
                    EnableDelete: false
                }, {
                    DocumentType: "Others",
                    EnableDelete: false
                }]
            });
            this.getView().setModel(n, "AttachModel")
        },
        _fBackEndInvocationError: function(e, t) {
            sap.ui.core.BusyIndicator.hide();
            var a;
            try {
                if (JSON.parse(e.responseText).error.innererror.errordetails.length > 0) {
                    a = JSON.parse(e.responseText).error.innererror.errordetails[0].message
                } else {
                    a = e.responseText
                }
            } catch (t) {
                a = e.responseText
            }
            sap.m.MessageBox.error(a)
        },
        onPressSelfUser: function() {
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                var t = e.substring(2, 7)
            } else {
                var t = "25591"
            }
            var a = "";
            this.getPensionDetails(t, a)
        },
        onAddItem: function(e) {
            var t = this.getView().getModel("oPayDetailsModel").getData();
            t.push({
                MonthYear: "",
                PresentDays: "",
                BasicPay: "",
                FixPersonalPay: "",
                ProfQualifiPay: "",
                SpecialPay: "",
                TempPayPostHeld: "",
                TempPayNoOfDays: "",
                TempPayAmount: ""
            });
            this.getView().getModel("oPayDetailsModel").setData(t);
            if (t.length === 15) {
                this.getView().byId("idAdd").setEnabled(false)
            }
        },
        onDeleteItem: function(e) {
            var t = this.getView().byId("idPayHistoryTable").getSelectedItem().getBindingContext("oPayDetailsModel").getPath().split("/")[1];
            var a = this.getView().getModel("oPayDetailsModel");
            var i = a.getData();
            i.splice(t, 1);
            this.getView().getModel("oPayDetailsModel").setData(i);
            if (Model.length < 15) {
                this.getView().byId("idAdd").setEnabled(true)
            }
        },
        onAddLOPItem: function(e) {
            var t = this.getView().getModel("LOPModel").getData();
            var a = t.length + 1;
            t.push({
                SrNo: a,
                FromDate: null,
                ToDate: null,
                NoOfDays: ""
            });
            this.getView().getModel("LOPModel").setData(t);
            if (t.length === 15) {
                this.getView().byId("idLOPAdd").setEnabled(false)
            }
        },
        onDeleteLOPItem: function(e) {
            var t = this.getView().byId("idLOPTable").getSelectedItem().getBindingContext("LOPModel").getPath().split("/")[1];
            var a = this.getView().getModel("LOPModel");
            var i = a.getData();
            i.splice(t, 1);
            for (var o = 0; o < i.length; o++) {
                i[o].SrNo = o + 1
            }
            this.getView().getModel("LOPModel").setData(i);
            this.getView().byId("idLOPTable").getSelectedItem().setSelected(false)
        },
        onAddSuspItem: function(e) {
            var t = this.getView().getModel("SuspModel").getData();
            var a = t.length + 1;
            t.push({
                SrNo: a,
                FromDate: null,
                ToDate: null,
                NoofDays: ""
            });
            this.getView().getModel("SuspModel").setData(t);
            if (t.length === 15) {
                this.getView().byId("idSuspAdd").setEnabled(false)
            }
        },
        onDeleteSuspItem: function(e) {
            var t = this.getView().byId("idSuspTable").getSelectedItem().getBindingContext("SuspModel").getPath().split("/")[1];
            var a = this.getView().getModel("SuspModel");
            var i = a.getData();
            i.splice(t, 1);
            for (var o = 0; o < i.length; o++) {
                i[o].SrNo = o + 1
            }
            this.getView().getModel("SuspModel").setData(i)
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().getModel("PLocalMDL").setProperty("/fullScreen", false);
            this.getView().getModel("PLocalMDL").setProperty("/exitFullScreen", true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().getModel("PLocalMDL").setProperty("/fullScreen", true);
            this.getView().getModel("PLocalMDL").setProperty("/exitFullScreen", false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        },
        onChangeMinority: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/IsMinor", true)
            } else {
                this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false)
            }
        },
        onChangeFamilyMinority: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", true);
                e.getSource().setValueState("None")
            } else {
                this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
                e.getSource().setValueState("None")
            }
        },
        onChangeAddFamilyMinority: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", true);
                e.getSource().setValueState("None")
            } else {
                this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
                e.getSource().setValueState("None")
            }
        },
        onChangeBankEmployee: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", true);
                e.getSource().setValueState("None")
            } else {
                this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
                e.getSource().setValueState("None")
            }
        },
        onChangeAddBankEmployee: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", true);
                e.getSource().setValueState("None")
            } else {
                this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
                e.getSource().setValueState("None")
            }
        },
        onChangeNomineeEmployee: function(e) {
            if (e.getSource().getSelectedKey() === "Yes") {
                this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", true)
            } else {
                this.getView().getModel("LocalMDL").setProperty("/IfNomineeBankEmployee", false)
            }
        },
        onPressNext: function() {
            var e = this.getView().byId("idPensionSection").getSelectedSubSection();
            this.getView().byId(e).setVisible(false);
            var t = Number(e.substring(7, 8)) + 1;
            if (t === 2) {
                this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", true);
                var a = "idPESub" + t;
                this.getView().byId(a).setVisible(true);
                var e = this.getView().byId("idPensionSection").setSelectedSubSection(a);
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            }
            if (t === 5) {
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", false);
                this.getView().byId("idSubmit").setVisible(true);
                this.getView().byId("idSave").setVisible(true);
                this.getView().byId("idCancel").setVisible(true);
                var a = "idPESub" + t;
                this.getView().byId(a).setVisible(true);
                var e = this.getView().byId("idPensionSection").setSelectedSubSection(a)
            } else {
                var a = "idPESub" + t;
                this.getView().byId(a).setVisible(true);
                var e = this.getView().byId("idPensionSection").setSelectedSubSection(a);
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            }
        },
        onPressPrevious: function() {
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            var e = this.getView().byId("idPensionSection").getSelectedSubSection();
            this.getView().byId(e).setVisible(false);
            var t = Number(e.substring(7, 8)) - 1;
            switch (t) {
            case 0:
                this.getOwnerComponent().getRouter().navTo("Pension");
                break;
            case 1:
                this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", true);
                var a = "idPESub" + t;
                this.getView().byId(a).setVisible(true);
                var e = this.getView().byId("idPensionSection").setSelectedSubSection(a);
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
                break;
            default:
                var a = "idPESub" + t;
                this.getView().byId(a).setVisible(true);
                var e = this.getView().byId("idPensionSection").setSelectedSubSection(a);
                this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", true);
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
                break
            }
        },
        onFileDeleted: function(e) {
            this.deleteItemById(e.getParameter("documentId"))
        },
        onStartUpload: function(e) {
            var t = this.getView().byId("UploadCollection");
            var a = t.getItems().length;
            if (a > 0) {
                t.upload()
            }
        },
        onBeforeUploadStarts: function(e) {
            var t = new d({
                name: "slug",
                value: e.getParameter("fileName")
            });
            e.getParameters().addHeaderParameter(t)
        },
        onUploadComplete: function(e) {
            var t = e.getParameter("files")[0].fileName;
            var a = this.getView().byId("UploadCollection");
            for (var i = 0; i < a.getItems().length; i++) {
                if (a.getItems()[i].getFileName() === sUploadedFileName) {
                    a.removeItem(a.getItems()[i]);
                    break
                }
            }
        },
        onSelectChange: function(e) {
            var t = this.getView().byId("UploadCollection");
            t.setShowSeparators(e.getParameters().selectedItem.getProperty("key"))
        },
        refreshData: function() {
            this.getView().getModel("PensionLocalMDL").setProperty("/RetirementDate", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/PensionType", "");
            this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/IfNomineeBankEmployee", false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().getModel("PLocalMDL").setProperty("/IsMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIsFamilyMinor", false);
            this.getView().getModel("PLocalMDL").setProperty("/IfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/AddIfBankEmployee", false);
            this.getView().getModel("PLocalMDL").setProperty("/NextVisible", false);
            this.getView().getModel("PLocalMDL").setProperty("/PreviousVisible", false);
            for (var e = 2; e < 6; e++) {
                var t = "idPESub" + e;
                this.getView().byId(t).setVisible(false)
            }
            this.getView().byId("idPESub1").setVisible(true);
            this.byId("idPensionSection").setSelectedSubSection("idPESub1");
            this.getView().getModel("PLocalMDL").setProperty("/DetailsVisible", true);
            this.getView().getModel("PensionLocalMDL").setProperty("/PensionFraction", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FractionPension2", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/AccountNo", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineePernr", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineeBomEmployee", "No");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineeIsMinor", "No");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineeGuardianName", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineeGuardianAddress", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/NomineeGuardianRelation", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyName", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyRelation", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyIdentificationMarks", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyBomEmployee", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyPernr", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyIsMinor", "No");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyGuardianName", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyGuardianAddress", "");
            this.getView().getModel("PensionLocalMDL").setProperty("/FamilyGuardianRelation", "")
        },
        onSubmit: function() {
            this.Type = "S";
            if (this.validateRequest()) {
                this.onCreateRequest()
            }
        },
        onSave: function() {
            this.Type = "D";
            this.onCreateRequest()
        },
        onPressPreview: function() {
            this.Type = "P";
            this.onCreateRequest()
        },
        dateForSap: function(e) {
            var t = new Date(e);
            var a = t.getUTCHours();
            var i = t.getUTCMinutes() + 1;
            var o = t.getUTCSeconds() + 1;
            var s = "";
            var r = "";
            var l = "";
            var n = "";
            var d = "";
            var g = "";
            r = t.getFullYear();
            l = t.getMonth();
            n = t.getDate();
            if (l < 10) {
                d = +l + 1;
                if (d < 10) {
                    d = "0" + d
                }
            } else
                d = "" + (+l + 1);
            if (n < 10)
                g = "0" + n;
            else
                g = "" + n;
            s = r + "-" + d + "-" + g;
            var c = s + "T" + a + ":" + i + ":" + o;
            return c
        },
        onCreateRequest: function() {
            var e = this.getView().getModel("PLocalMDL").getProperty("/Pernr");
            var t = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyyMMddHHmmss"
            });
            this.RequestId = this.getView().getModel("PensionLocalMDL").getProperty("/RequestId");
            if (!this.RequestId) {
                this.RequestId = "PEN" + t.format(new Date) + e
            }
            var a = this.getView().getModel("PensionLocalMDL");
            var i = new sap.ui.model.json.JSONModel;
            var o = a.getJSON();
            i.setJSON(o);
            i.oData.RequestId = this.RequestId;
            i.oData.RequestType = this.Type;
            i.oData.Branchcode = S;
            var s = a.oData.Shares;
            var r = a.oData.Shares1;
            var l = Number(s) + Number(r);
            if (l < "100" || l > "100") {
                sap.m.MessageBox.information("Enter Share should be 100%");
                return
            }
            i.oData.RetirementDate = this.getView().getModel("PensionLocalMDL").getProperty("/RetirementDate");
            i.oData.DateOfBirth = new Date(i.oData.DateOfBirth);
            i.oData.DateOfJoining = new Date(i.oData.DateOfJoining);
            i.oData.NOMINEEDOB = new Date(i.oData.NOMINEEDOB);
            i.oData.FamilyAge = this.dateForSap(this.getView().byId("idAge").getDateValue());
            if (this.getView().getModel("oPayDetailsModel")) {
                i.oData.PayDetails = this.getView().getModel("oPayDetailsModel").getData()
            }
            for (let e = 0; e < i.oData.LopDates.results.length; e++) {
                i.oData.LopDates.results[e].FromDate = this.dateForSap(i.oData.LopDates.results[e].FromDate);
                i.oData.LopDates.results[e].ToDate = this.dateForSap(i.oData.LopDates.results[e].ToDate)
            }
            for (let e = 0; e < i.oData.SuspensionDate.results.length; e++) {
                i.oData.SuspensionDate.results[e].FromDate = this.dateForSap(i.oData.SuspensionDate.results[e].FromDate);
                i.oData.SuspensionDate.results[e].ToDate = this.dateForSap(i.oData.SuspensionDate.results[e].ToDate)
            }
            if (i.oData.RequestType == "S") {
                if (i.oData.FamilyHandicap == "Yes" && !w[6].FileName) {
                    sap.m.MessageBox.information("Please upload attachment for Nominee Physically Handicapped");
                    return
                }
                if (i.oData.AddNomineeHandicap == "Yes" && !w[7].FileName) {
                    sap.m.MessageBox.information("Please upload attachment for Additional Physically Handicapped");
                    return
                }
            }
            var n = this.getView().byId("UploadCollection");
            var d = n.getItems().length;
            var g = d + " file(s)";
            var c = n.getItems();
            var h = this.getView().getModel("AttachmentModel").getData();
            var p = this.getView().getModel("AttachmentModel");
            var h = p.getData();
            var u = [];
            for (var m = 0; m < h.length; m++) {
                var P = new Date;
                var y = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "dd.MM.yyyy"
                });
                var f = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "HH:mm:ss"
                });
                var M = y.format(P);
                var V = f.format(P);
                var D = {
                    Pernr: e,
                    RequestId: this.RequestId,
                    FileName: h[m].Fname,
                    Value: h[m].Fdata,
                    DocType: h[m].DocType,
                    MimeType: h[m].Ftype
                };
                u.push(D)
            }
            i.oData.Attachments = u;
            sap.ui.core.BusyIndicator.show(0);
            i.oData.PensionType = localStorage.getItem("PensionType");
            this.getView().getModel().create("/PensionSet", i.oData, {
                success: function(e, t) {
                    this.getView().getModel().setUseBatch(true);
                    var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    sap.ui.core.BusyIndicator.hide();
                    if (this.Type === "S") {
                        sap.m.MessageBox.success("Penison Application with id " + this.RequestId + " has been successfully submitted", {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        });
                        var i = [];
                        var o = this.getView().getModel("PensionLocalMDL").getProperty("/Pernr");
                        var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,o);
                        i.push(s);
                        this.getView().getModel().read("/PensionSet", {
                            filters: i,
                            success: function(e, t) {
                                var a = new sap.ui.model.json.JSONModel(e.results);
                                this.getView().setModel(a, "oHistoryModel")
                            }
                            .bind(this),
                            error: this._fBackEndInvocationError
                        });
                        this.refreshData()
                    } else if (this.Type === "D") {
                        sap.m.MessageBox.success("Information you have entered has been successfully saved", {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        })
                    } else {
                        var r = new sap.m.PDFViewer;
                        var l = this.getView().getModel().sServiceUrl;
                        var n = l + "/AttachmentSet(Pernr='',RequestId='" + this.RequestId + "')/$value";
                        r.setSource(n);
                        r.setTitle("Pension Application");
                        r.open()
                    }
                }
                .bind(this),
                error: this._fBackEndInvocationError
            })
        },
        onValueHelpWithSuggestionsRequestedBranch: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.BranchValueHelp", this);
            this.getView().addDependent(this._oValueHelpDialogBranch);
            this.EmpInput = e.getSource();
            this._oValueHelpDialogBranch.open()
        },
        fnCancelBranch: function() {
            this._oValueHelpDialogBranch.destroy()
        },
        onSearchBranchDescription: function(e) {
            var t = e.mParameters.newValue;
            var a = [];
            a.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "ZbranchText",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onSearchBranch: function(e) {
            var t = e.mParameters.newValue;
            var a = [];
            a.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "Zbbranch",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        handleValueHelpSelected: function(e) {
            var t = e.getParameter("selectedItem");
            this.EmpInput.setValue(t.getBindingContext().getObject().PERNR)
        },
        onConfirm: function(e) {
            this.getView().byId("idPFNo").setValue(e.getSource().getBindingContext().getProperty("PERNR"));
            p._oValueHelpDialog.close();
            p._oValueHelpDialog.destroy();
            p._oValueHelpDialog = null
        },
        onSearch: function(e) {
            var t = e.mParameters.query;
            this.CompanyCode = t;
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var a = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        handleValueHelpSelected: function(e) {
            var t = e.getParameter("selectedItem");
            this.EmpInput.setValue(t.getBindingContext().getObject().PERNR)
        },
        onConfirmBranch: function(e) {
            var t = e.getSource().getBindingContext().getProperty("ZbranchText");
            S = e.getSource().getBindingContext().getProperty("Zbbranch");
            this.getView().byId("idBranch").setValue(t);
            this._oValueHelpDialogBranch.destroy()
        },
        fnCancel: function() {
            this._oValueHelpDialog.close();
            this._oValueHelpDialog.destroy();
            this._oValueHelpDialog = null;
            this.CompanyCode = "*";
            this.branch = "N";
            this.zone = "N"
        },
        onValueHelpWithSuggestionsRequested: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions", this);
            this.getView().addDependent(this._oValueHelpDialog);
            this.EmpInput = e.getSource();
            this._oValueHelpDialog.open();
            this.CompanyCode = this.getView().byId("idPFNo").getValue();
            sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBox: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
            if (e === true) {
                this.branch = "Y"
            } else {
                this.branch = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBoxzone: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
            if (e === true) {
                this.zone = "Y"
            } else {
                this.zone = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onPressAttach: function(e) {
            var t = e.getSource().getBindingContext("AttachModel").getObject().DocumentType;
            var a;
            switch (t) {
            case "Photograph of the Pensioner with Spouse/Family Pensioner":
                a = "Photograph of the Pensioner with Family Pensioner";
                break;
            case "Signature of Pensioner":
                a = "Signature of Pensioner";
                break;
            case "Signature of Family Pensioner":
                a = "Signature of Family Pensioner";
                break;
            case "Signature of Gauradian(if Family Pensioner is minor)":
                a = "Signature of Gauradian";
                break;
            case "Photograph of Guardian(if Family Pensioner is minor)":
                a = "Photograph of Guardian";
                break;
            case "Others":
                a = "Others";
                break;
            case "Photograph of the Pensioner":
                a = "Photograph of the Pensioner";
                break;
            case "Nominee Physically Handicapped":
                a = "Nominee Physically Handicapped";
                break;
            case "Additional Nominee Physically Handicapped":
                a = "Additional Nominee Physically Handicapped";
                break;
            default:
            }
            p.DocType = a;
            this.doctype = e.getSource().getBindingContext("AttachModel").getObject().DocumentType;
            this.path = e.getSource().getBindingContext("AttachModel").getPath();
            var i = this.getView().getModel("AttachModel").getProperty(this.path).Attachment;
            if (i === "true") {
                var o = !!p.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error("Allow only one Attachment", {
                    styleClass: o ? "sapUiSizeCompact" : ""
                });
                return
            }
            if (!this._AttacmentDialog) {
                this._AttacmentDialog = sap.ui.xmlfragment("Attach", "zterminalreq.Fragment.CustomAttachments", this);
                this.getView().addDependent(this._AttacmentDialog)
            }
            this._AttacmentDialog.open()
        },
        handleCloseAttachments: function() {
            var e = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            e.setValue("");
            this._AttacmentDialog.close();
            this._AttacmentDialog.destroy();
            this._AttacmentDialog = null
        },
        onChangeFile: function(e) {
            var t = e.getSource();
            y = [];
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        handleFileSelect: function(e) {
            var t;
            var a = [];
            var i = 0;
            var o = e.getParameters().files;
            for (var s = 0; s < o.length; s++) {
                var r = o[s];
                var l = new FileReader;
                var n = i;
                var d = r.name;
                var g = r.type;
                if (g === "image/jpeg") {
                    t = "image/jpeg"
                } else if (g === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                    t = ".xlsx"
                } else if (g === "application/kswps") {
                    t = ".PDF"
                } else {
                    t = g
                }
                l.onload = function(e) {
                    var i;
                    if (!e) {
                        i = l.content
                    } else {
                        i = e.target.result
                    }
                    var o = btoa(i);
                    var s = {
                        Linum: n.toString(),
                        Fname: d.toString(),
                        Ftype: t.toString(),
                        Fdata: o,
                        MimeType: g,
                        DocType: p.DocType
                    };
                    a.push(s);
                    y.push(a);
                    var r = p.getView().getModel("AttachmentModel");
                    var c = r.getData();
                    c.push(s)
                }
                ;
                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function(e) {
                        var t = "";
                        var i = this;
                        var o = new FileReader;
                        o.onload = function(e) {
                            var a = new Uint8Array(o.result);
                            var s = a.byteLength;
                            for (var r = 0; r < s; r++) {
                                t += String.fromCharCode(a[r])
                            }
                            i.content = t;
                            $(i).trigger("onload")
                        }
                        ;
                        o.readAsArrayBuffer(e);
                        y.push(a)
                    }
                }
                l.readAsBinaryString(r);
                i = i + 1
            }
        },
        handleSaveAttachments: function(e) {
            this.custattacharray.push({
                path: this.path
            });
            var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            var a = t.FUEl.files[0];
            var i = this.getView().getModel();
            if (this.doctype === "Photograph of the Pensioner") {
                if (a.type.substring(0, 5) !== "image") {
                    var o = "Please select a valid image";
                    var s = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(o, {
                        styleClass: s ? "sapUiSizeCompact" : ""
                    });
                    return
                }
                var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
                var a = t.FUEl.files[0];
                var r = URL.createObjectURL(a)
            }
            var l = [];
            l.push(a);
            var n = this.getView().getModel("PensionLocalMDL").getProperty("/Pernr");
            t.setValue("");
            this._AttacmentDialog.close();
            this._AttacmentDialog.destroy();
            this._AttacmentDialog = null;
            this.getView().getModel("AttachModel").setProperty(this.path + "/FileName", l[0].name);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableDelete", true);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableAttach", false)
        },
        onDeleteFile: function(e) {
            var t = e.getSource().getBindingContext("AttachModel").getPath();
            var a = this.getView().getModel("AttachmentModel");
            var i = a.getData();
            for (var o in i) {
                var s = this.getView().getModel("AttachModel").getProperty(t + "/FileName");
                if (i[o].Fname === s) {
                    i.splice(o, 1)
                }
            }
            this.getView().getModel("AttachModel").setProperty(t + "/FileName", "");
            this.getView().getModel("AttachModel").setProperty(t + "/EnableDelete", false);
            this.getView().getModel("AttachModel").setProperty(t + "/EnableAttach", true)
        },
        onChangeSection: function(e) {
            var t = e.getParameters().section.getTitle();
            if (t == "Claim History") {
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idNext").setVisible(false);
                this.getView().byId("idPrevious").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            } else {
                for (var a = 2; a < 6; a++) {
                    var i = "idPESub" + a;
                    this.getView().byId(i).setVisible(false)
                }
                this.getView().byId("idPESub1").setVisible(true);
                this.byId("idPensionSection").setSelectedSubSection("idPESub1");
                this.getView().getModel("PLocalMDL").setProperty("/NextVisible", true);
                this.getView().byId("idSubmit").setVisible(true);
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            }
        },
        onPressDownload: function(e) {
            this.path = e.getSource().getBindingContext("oHistoryModel").getPath();
            var t = this.getView().getModel("oHistoryModel").getProperty(this.path + "/RequestId");
            var a = t.substring(17, 23);
            var i = this.getView().getModel().sServiceUrl;
            var o = i + "/AttachmentSet(Pernr='" + a + "',RequestId='" + t + "',FileName='SANCTION_LETTER.PDF')/$value";
            window.open(o)
        },
        dateForSap: function(e) {
            var t = new Date(e);
            var a = t.getUTCHours();
            var i = t.getUTCMinutes() + 1;
            var o = t.getUTCSeconds() + 1;
            var s = "";
            var r = "";
            var l = "";
            var n = "";
            var d = "";
            var g = "";
            r = t.getFullYear();
            l = t.getMonth();
            n = t.getDate();
            if (l < 10) {
                d = +l + 1;
                if (d < 10) {
                    d = "0" + d
                }
            } else
                d = "" + (+l + 1);
            if (n < 10)
                g = "0" + n;
            else
                g = "" + n;
            s = r + "-" + d + "-" + g;
            var c = s + "T" + a + ":" + i + ":" + o;
            return c
        }
    })
});
sap.ui.predefine("zterminalreq/controller/deceasedPension.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "zterminalreq/model/formatter"], function(e, t, i, a, s, r, l, o, n, d, g, h, c) {
    "use strict";
    var u, p, m = [];
    return e.extend("zterminalreq.controller.deceasedPension", {
        onInit: function() {
            this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            p = this;
            var e = new t([]);
            this.getView().setModel(e, "AttachmentModel");
            this.getOwnerComponent().getRouter().getRoute("familyPension").attachPatternMatched(this._onObjectMatched, this);
            u = new t;
            this.getView().setModel(u, "DPLocalMDL");
            u.setDefaultBindingMode("TwoWay")
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(false);
            this.getView().byId("idExitFull").setVisible(true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        },
        _onObjectMatched: function() {
            this.refreshData()
        },
        onValueHelpWithSuggestionsRequestedBranch: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.BranchValueHelp", this);
            this.getView().addDependent(this._oValueHelpDialogBranch);
            this.EmpInput = e.getSource();
            this._oValueHelpDialogBranch.open()
        },
        onValueHelpWithSuggestionsRequested: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions", this);
            this.EmpInput = e.getSource();
            this._oValueHelpDialog.open();
            this.CompanyCode = e.getSource().getValue();
            sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBox: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
            if (e === true) {
                this.branch = "Y"
            } else {
                this.branch = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBoxzone: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
            if (e === true) {
                this.zone = "Y"
            } else {
                this.zone = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        handleValueHelpSelected: function(e) {
            var t = e.getParameter("selectedItem");
            this.EmpInput.setValue(t.getBindingContext().getObject().PERNR)
        },
        onConfirm: function(e) {
            this.getView().byId("idPFNo").setValue(e.getSource().getBindingContext().getProperty("PERNR"));
            this._oValueHelpDialog.destroy()
        },
        onConfirmBranch: function(e) {
            this.getView().byId("idAppBranchNo").setValue(e.getSource().getBindingContext().getProperty("Zbbranch"));
            this._oValueHelpDialogBranch.destroy()
        },
        fnCancel: function() {
            this._oValueHelpDialog.destroy();
            this.CompanyCode = "*";
            this.branch = "N";
            this.zone = "N"
        },
        onChangePernr: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                e.getSource().setValueState("Error");
                var a = this.oResourceBundle.getText("validNumberError");
                sap.m.MessageBox.error(a, {
                    styleClass: i ? "sapUiSizeCompact" : ""
                })
            } else {
                e.getSource().setValueState("None")
            }
        },
        onPressApply: function() {
            var e = this.getView().byId("idPFNo").getValue();
            this.getView().getModel("DPoData").read("/DeceasedSet(RequestId='',Pernr='" + e + "')", {
                urlParameters: {
                    $expand: "Attachment"
                },
                success: function(e, t) {
                    this.getView().byId("idEnterPF").setVisible(false);
                    this.getView().byId("idApplication").setVisible(true);
                    this.getView().byId("idcheck").setVisible(true);
                    var i = new sap.ui.model.json.JSONModel(e.Attachment.results);
                    p.getView().byId("UploadCollection").setModel(i);
                    this.getView().byId("UploadCollection").setVisible(true);
                    this.getView().byId("idSubmit").setVisible(true);
                    this.getView().byId("idCancel").setVisible(true);
                    this.getView().getModel("DPLocalMDL").setData(e);
                    if (Number(e.ApplicantAdhaarNo).toString() !== "0") {
                        this.getView().byId("idAppadh").setValue(Number(e.ApplicantAdhaarNo).toString())
                    } else {
                        this.getView().byId("idAppadh").setValue("")
                    }
                    this.getView().byId("idDecName").setValue(e.PensionerName);
                    this.getView().byId("idcadre").setValue(e.PensionerCadre);
                    this.getView().byId("idPensionAccount").setValue(e.PensionBranch);
                    this.getView().byId("idpenamt").setValue(e.PensionAmount);
                    var a = [];
                    var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                    a.push(s);
                    this.getView().getModel("DPoData").read("/DeceasedSet", {
                        filters: a,
                        success: function(e, t) {
                            var i = new sap.ui.model.json.JSONModel(e.results);
                            this.getView().setModel(i, "oClaimHistoryModel")
                        }
                        .bind(this),
                        error: function(e, t) {}
                    })
                }
                .bind(this),
                error: function(e, t) {
                    this.getView().byId("idApply").setEnabled(true);
                    var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    var a = JSON.parse(e.responseText).error.message.value;
                    sap.m.MessageBox.error(a, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    })
                }
                .bind(this)
            })
        },
        onAfterRendering: function() {
            this.getView().byId("idappdob").setMaxDate(new Date);
            this.image = this.getView().byId("image");
            this.custattacharray = [];
            this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                this.requestedBy = e.substring(2, 7)
            } else {}
            this.branch = "N";
            this.zone = "N";
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("UploadCollection").setVisible(false);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idcheck").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().byId("idAppemployeebank").setVisible(false);
            this.getView().byId("idPFAccount").setVisible(false);
            this.getView().byId("idGuaName").setVisible(false);
            this.getView().byId("idGuAddr").setVisible(false);
            this.getView().byId("idGuaAddr2").setVisible(false);
            this.getView().byId("idGuaDis").setVisible(false);
            this.getView().byId("idGuastate").setVisible(false);
            this.getView().byId("idGuaPin").setVisible(false);
            this.getView().byId("idGuarel").setVisible(false);
            this.getView().byId("idsourcepension").setVisible(false);
            this.getView().byId("idpenamt").setVisible(false);
            this.getView().getModel("DPoData").read("/ZhrSrchBranchSet", {
                success: function(e) {
                    var t = new sap.ui.model.json.JSONModel(e.results);
                    p.getView().setModel(t, "oBranchModel")
                },
                error: function(e) {}
            });
            var t = new sap.ui.model.json.JSONModel([]);
            var i = new sap.ui.model.json.JSONModel({
                DocumentTypes: [{
                    DocumentType: "Photograph of applicant",
                    EnableDelete: false
                }, {
                    DocumentType: "Death Certificate of the employee",
                    EnableDelete: false
                }, {
                    DocumentType: "Applicant's age certificate",
                    EnableDelete: false
                }, {
                    DocumentType: "Affidavit",
                    EnableDelete: false
                }, {
                    DocumentType: "Others",
                    EnableDelete: false
                }]
            });
            this.getView().setModel(i, "AttachModel")
        },
        onSubmit: function() {
            this.Type = "S";
            if (this.validateData() && this.validateAttachments()) {
                this.onCreateRequest()
            }
        },
        validateData: function() {
            var e = this.getView().byId("idPFNo").getValue();
            if (e) {
                if (isNaN(e)) {
                    var t = this.oResourceBundle.getText("ValidPernrError");
                    var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(t, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    });
                    this.getView().byId("idPFNo").setValueState("Error");
                    return false
                } else {
                    var a = false;
                    ["iddateofdeath", "idAppName", "idApprel", "idMartialStatus", "idAppAddr", "idAppDis", "idAppState", "idAppPin", "idAppMobile", "idAppemployee", "ididenticationmark", "idappdob", "idminor", "idchallenged", "idAppBranchNo", "idpenaccNo", "idsource"].every(function(e) {
                        if (p.getView().byId(e).getValue() == null || p.getView().byId(e).getValue() == "") {
                            p.getView().byId(e).setValueState("Error");
                            var t = p.oResourceBundle.getText("validateError");
                            var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.error(t, {
                                styleClass: i ? "sapUiSizeCompact" : ""
                            });
                            a = true;
                            return false
                        } else {
                            return true
                        }
                    });
                    if (a === false) {
                        if (p.getView().byId("idcheck").getSelected() === false) {
                            p.getView().byId("idcheck").setValueState("Error");
                            var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.error("Please Check the box", {
                                styleClass: i ? "sapUiSizeCompact" : ""
                            });
                            return false
                        }
                    }
                    return true
                }
            }
        },
        onChangeInput: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        onChangedate: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
            var t = this.getView().getModel("DPLocalMDL").getProperty("/ApplicantDateOfBirth");
            var i = new Date;
            var a = i.getUTCFullYear() - t.getUTCFullYear();
            this.getView().getModel("DPLocalMDL").setProperty("/ApplicantAge", a.toString())
        },
        onChangeInputNumber: function(e) {
            var t = e.getSource().getValue();
            if (t) {
                if (isNaN(t)) {
                    var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    e.getSource().setValueState("Error");
                    var a = this.oResourceBundle.getText("validNumberError");
                    sap.m.MessageBox.error(a, {
                        styleClass: i ? "sapUiSizeCompact" : ""
                    })
                } else {
                    e.getSource().setValueState("None")
                }
            }
        },
        onchangepan: function(e) {
            var t = /^[0-9a-zA-Z]+$/;
            var i = e.getSource().getValue();
            if (i) {
                if (t.test(i)) {
                    e.getSource().setValueState("None")
                } else {
                    var a = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    e.getSource().setValueState("Error");
                    var s = this.oResourceBundle.getText("Enter a valid Alpha-Numeric Text");
                    sap.m.MessageBox.error(s, {
                        styleClass: a ? "sapUiSizeCompact" : ""
                    })
                }
            }
        },
        onchangename: function(e) {
            var t = /^[ A-Za-z]+$/;
            var i = e.getSource().getValue();
            if (i) {
                if (t.test(i)) {
                    e.getSource().setValue(i);
                    e.getSource().setValueState("None")
                } else {
                    var a = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    e.getSource().setValueState("Error");
                    var s = this.oResourceBundle.getText("Enter a valid Text");
                    sap.m.MessageBox.error(s, {
                        styleClass: a ? "sapUiSizeCompact" : ""
                    })
                }
            }
        },
        onChangeBox: function(e) {
            if (e.getSource().getSelected() === true) {
                p.getView().byId("idcheck").setValueState("None")
            } else {
                p.getView().byId("idcheck").setValueState("Error")
            }
        },
        onchangeemployee: function(e) {
            var t = e.getSource().getSelectedKey();
            if (t === "Yes") {
                this.getView().byId("idAppemployeebank").setVisible(true)
            } else {
                this.getView().byId("idAppemployeebank").setVisible(false)
            }
        },
        onchangebank: function(e) {
            var t = e.getSource().getSelectedKey();
            if (t === "Yes") {
                this.getView().byId("idPFAccount").setVisible(true)
            } else {
                this.getView().byId("idPFAccount").setVisible(false)
            }
        },
        onchangechallenged: function(e) {
            var t = this.getView().byId("idchallenged").getSelectedKey();
            var i = this.getView().byId("idminor").getSelectedKey();
            if (i === "Yes" || t === "Yes") {
                this.getView().byId("idGuaName").setVisible(true);
                this.getView().byId("idGuAddr").setVisible(true);
                this.getView().byId("idGuaAddr2").setVisible(true);
                this.getView().byId("idGuaDis").setVisible(true);
                this.getView().byId("idGuastate").setVisible(true);
                this.getView().byId("idGuaPin").setVisible(true);
                this.getView().byId("idGuarel").setVisible(true)
            } else {
                this.getView().byId("idGuaName").setVisible(false);
                this.getView().byId("idGuAddr").setVisible(false);
                this.getView().byId("idGuaAddr2").setVisible(false);
                this.getView().byId("idGuaDis").setVisible(false);
                this.getView().byId("idGuastate").setVisible(false);
                this.getView().byId("idGuaPin").setVisible(false);
                this.getView().byId("idGuarel").setVisible(false)
            }
        },
        onchangesource: function(e) {
            var t = e.getSource().getSelectedKey();
            if (t === "Yes") {
                this.getView().byId("idsourcepension").setVisible(true);
                this.getView().byId("idpenamt").setVisible(true)
            } else {
                this.getView().byId("idsourcepension").setVisible(false);
                this.getView().byId("idpenamt").setVisible(false)
            }
        },
        validateAttachments: function() {
            var e = this.getView().getModel("AttachModel").getData();
            var t = false;
            for (var i in e.DocumentTypes) {
                if (e.DocumentTypes[i].DocumentType !== "Others") {
                    if (!e.DocumentTypes[i].FileName) {
                        t = true;
                        var a = "Please attach the " + e.DocumentTypes[i].DocumentType;
                        var s = !!p.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(a, {
                            styleClass: s ? "sapUiSizeCompact" : ""
                        });
                        break
                    }
                }
            }
            if (t === false) {
                return true
            }
        },
        dateForSap: function(e) {
            var t = new Date(e);
            var i = t.getUTCHours();
            var a = t.getUTCMinutes() + 1;
            var s = t.getUTCSeconds() + 1;
            var r = "";
            var l = "";
            var o = "";
            var n = "";
            var d = "";
            var g = "";
            l = t.getFullYear();
            o = t.getMonth();
            n = t.getDate();
            if (o < 10) {
                d = +o + 1;
                if (d < 10) {
                    d = "0" + d
                }
            } else
                d = "" + (+o + 1);
            if (n < 10)
                g = "0" + n;
            else
                g = "" + n;
            r = l + "-" + d + "-" + g;
            var h = r + "T" + i + ":" + a + ":" + s;
            return h
        },
        onCreateRequest: function() {
            this.getView().getModel("DPLocalMDL").setProperty("/RequestType", this.Type);
            var e = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyyMMddHHmmss"
            });
            var t = this.getView().byId("idPFNo").getValue();
            if (!this.RequestId) {
                this.RequestId = "DP" + e.format(new Date) + t
            }
            var i = this.getView().getModel("DPLocalMDL");
            var a = new sap.ui.model.json.JSONModel;
            var s = i.getJSON();
            a.setJSON(s);
            a.oData.PensionerName = this.getView().byId("idDecName").getValue();
            a.oData.PensionerCadre = this.getView().byId("idcadre").getValue();
            a.oData.PensionBranch = this.getView().byId("idPensionAccount").getValue();
            var r = this.getView().byId("UploadCollection");
            var l = r.getItems().length;
            var o = l + " file(s)";
            var n = r.getItems();
            var d = this.getView().getModel("AttachmentModel");
            var g = d.getData();
            var h = [];
            for (var c in g) {
                var u = new Date;
                var p = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "dd.MM.yyyy"
                });
                var m = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "HH:mm:ss"
                });
                var V = p.format(u);
                var b = m.format(u);
                var y = {
                    Pernr: t,
                    RequestId: this.RequestId,
                    FileName: g[c].Fname,
                    Value: g[c].Fdata,
                    MimeType: g[c].MimeType
                };
                h.push(y)
            }
            a.oData.Attachment = h;
            a.oData.RequestId = this.RequestId;
            a.oData.ApplicantDateOfBirth = this.dateForSap(this.getView().byId("idappdob").getDateValue());
            a.oData.PensionerDateOfDeath = new Date(a.oData.PensionerDateOfDeath);
            var f = new sap.m.BusyDialog;
            f.open();
            this.getView().getModel("DPoData").setUseBatch(false);
            this.getView().getModel("DPoData").create("/DeceasedSet", a.oData, {
                success: function(e, t) {
                    f.close();
                    var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    if (this.Type === "S") {
                        sap.m.MessageBox.success("Request " + this.RequestId + " has been successfully submitted", {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        });
                        var a = [];
                        var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                        a.push(s);
                        this.getView().getModel("DPoData").read("/DeceasedSet", {
                            filters: a,
                            success: function(e, t) {
                                var i = new sap.ui.model.json.JSONModel(e.results);
                                this.getView().setModel(i, "oClaimHistoryModel")
                            }
                            .bind(this),
                            error: function(e, t) {}
                        });
                        this.refreshData();
                        this.getView().byId("idApply").setEnabled(true)
                    } else if (this.Type === "D") {
                        sap.m.MessageBox.success("The information you have entered has been saved successfully", {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        })
                    }
                }
                .bind(this),
                error: function(e, t) {
                    f.close();
                    if (JSON.parse(e.responseText).error.innererror.errordetails.length > 0) {
                        i = JSON.parse(e.responseText).error.innererror.errordetails[0].message
                    } else {
                        var i = $(e.responseText).find("message").first().text()
                    }
                    sap.m.MessageBox.error(i)
                }
                .bind(this)
            })
        },
        onPressCancel: function() {
            this.refreshData()
        },
        refreshData: function() {
            if (this.getView().getModel("DPLocalMDL")) {
                this.getView().getModel("DPLocalMDL").setData()
            }
            this.getView().byId("iddateofdeath").setValue("");
            this.getView().byId("idAppName").setValue("");
            this.getView().byId("idApprel").setValue("");
            this.getView().byId("idMartialStatus").setSelectedKey();
            this.getView().byId("idAppAddr").setValue("");
            this.getView().byId("idAppAddr2").setValue("");
            this.getView().byId("idAppDis").setValue("");
            this.getView().byId("idAppState").setValue("");
            this.getView().byId("idAppPin").setValue("");
            this.getView().byId("idApppan").setValue("");
            this.getView().byId("idAppadh").setValue("");
            this.getView().byId("idAppMobile").setValue("");
            this.getView().byId("idAppAccount").setValue("");
            this.getView().byId("idAppemployee").setSelectedKey();
            this.getView().byId("idAppemployeebank").setSelectedKey();
            this.getView().byId("idPFAccount").setValue("");
            this.getView().byId("ididenticationmark").setValue("");
            this.getView().byId("idappdob").setValue("");
            this.getView().byId("idage").setValue("");
            this.getView().byId("idminor").setSelectedKey();
            this.getView().byId("idchallenged").setSelectedKey();
            this.getView().byId("idGuaName").setValue("");
            this.getView().byId("idGuAddr").setValue("");
            this.getView().byId("idGuaAddr2").setValue("");
            this.getView().byId("idGuaDis").setValue("");
            this.getView().byId("idGuastate").setValue("");
            this.getView().byId("idGuaPin").setValue("");
            this.getView().byId("idGuarel").setValue("");
            this.getView().byId("idAppBranchNo").setValue("");
            this.getView().byId("idpenaccNo").setValue("");
            this.getView().byId("idsource").setSelectedKey();
            this.getView().byId("idsourcepension").setValue("");
            this.getView().byId("idpenamt").setValue("");
            this.getView().byId("idcheck").setSelected(false);
            this.getView().byId("idPFNo").setValue("");
            this.getView().byId("UploadCollection").setVisible(false);
            this.getView().byId("idEnterPF").setVisible(true);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idcheck").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idApply").setEnabled(true);
            this.getView().byId("idCancel").setVisible(false);
            if (this.image) {
                this.image.setSrc(null)
            }
            this.getView().getModel("AttachmentModel").setData([]);
            var e = this.getView().getModel("AttachModel").getData();
            for (var t in e.DocumentTypes) {
                e.DocumentTypes[0].FileName = "";
                e.DocumentTypes[0].EnableDelete = false;
                e.DocumentTypes[0].EnableAttach = true
            }
            this.getView().getModel("AttachModel").setData(e)
        },
        onChangePfno: function(e) {
            var t = e.getSource().getValue();
            if (!isNaN(t)) {
                this.getView().byId("idPFNo").setValueState("None");
                this.getView().getModel("DPoData").read("/DeceasedSet(RequestId='',Pernr='" + t + "')", {
                    urlParameters: {
                        $expand: "Attachment"
                    },
                    success: function(e, t) {
                        this.getView().getModel("DPLocalMDL").setData(e);
                        this.getView().byId("idDecName").setValue(e.PensionerName);
                        this.getView().byId("idcadre").setValue(e.PensionerCadre);
                        this.getView().byId("idPensionAccount").setValue(e.PensionBranch);
                        this.getView().getModel("AttachmentModel", e.Attachment.results)
                    }
                    .bind(this),
                    error: function(e, t) {
                        var i = !!this.getView().$().closest(".sapUiSizeCompact").length;
                        var a = JSON.parse(e.responseText).error.message.value;
                        sap.m.MessageBox.error(a, {
                            styleClass: i ? "sapUiSizeCompact" : ""
                        })
                    }
                    .bind(this)
                })
            } else {
                var i = this.oResourceBundle.getText("ValidPernrError");
                sap.m.MessageBox.error(i, {
                    styleClass: bCompact ? "sapUiSizeCompact" : ""
                });
                this.getView().byId("idPFNo").setValueState("Error")
            }
        },
        onPressPrevious: function() {
            this.getOwnerComponent().getRouter().navTo("Pension")
        },
        fnCancelBranch: function() {
            this._oValueHelpDialogBranch.destroy()
        },
        onSearchBranchDescription: function(e) {
            var t = e.mParameters.newValue.toUpperCase();
            var i = [];
            i.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "ZbranchText",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: i,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onSearchBranch: function(e) {
            var t = e.mParameters.newValue;
            var i = [];
            i.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "Zbbranch",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: i,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onFileDeleted: function(e) {
            this.deleteItemById(e.getParameter("documentId"))
        },
        onStartUpload: function(e) {
            var t = this.getView().byId("UploadCollection");
            var i = t.getItems().length;
            if (i > 0) {
                t.upload()
            }
        },
        onBeforeUploadStarts: function(e) {
            var t = new d({
                name: "slug",
                value: e.getParameter("fileName")
            });
            e.getParameters().addHeaderParameter(t)
        },
        onUploadComplete: function(e) {
            var t = e.getParameter("files")[0].fileName;
            var i = this.getView().byId("UploadCollection");
            for (var a = 0; a < i.getItems().length; a++) {
                if (i.getItems()[a].getFileName() === sUploadedFileName) {
                    i.removeItem(i.getItems()[a]);
                    break
                }
            }
        },
        onSelectChange: function(e) {
            var t = this.getView().byId("UploadCollection");
            t.setShowSeparators(e.getParameters().selectedItem.getProperty("key"))
        },
        onPressAttach: function(e) {
            this.doctype = e.getSource().getBindingContext("AttachModel").getObject().DocumentType;
            this.path = e.getSource().getBindingContext("AttachModel").getPath();
            var t = this.getView().getModel("AttachModel").getProperty(this.path).Attachment;
            if (t === "true") {
                var i = !!p.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error("Allow only one Attachment", {
                    styleClass: i ? "sapUiSizeCompact" : ""
                });
                return
            }
            if (!this._AttacmentDialog) {
                this._AttacmentDialog = sap.ui.xmlfragment("Attach", "zterminalreq.Fragment.CustomAttachments", this);
                this.getView().addDependent(this._AttacmentDialog)
            }
            this._AttacmentDialog.open()
        },
        handleCloseAttachments: function() {
            var e = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            e.setValue("");
            this._AttacmentDialog.close()
        },
        onDeleteFile: function(e) {
            var t = e.getSource().getBindingContext("AttachModel").getPath();
            var i = t.split("/")[1];
            var a = this.getView().getModel("AttachmentModel");
            var s = a.getData();
            for (var r in s) {
                var l = this.getView().getModel("AttachModel").getProperty(t + "/FileName");
                if (s[r].Fname === l) {
                    s.splice(r, 1)
                }
            }
            this.getView().getModel("AttachModel").setProperty(t + "/FileName", "");
            this.getView().getModel("AttachModel").setProperty(t + "/EnableDelete", false);
            this.getView().getModel("AttachModel").setProperty(t + "/EnableAttach", true)
        },
        onChangeFile: function(e) {
            var t = e.getSource();
            m = [];
            p = this;
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        onAttachmentPress: function(e) {
            var t = e.getSource();
            var a = new sap.m.UploadCollectionParameter({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            t.addHeaderParameter(a);
            var s = e.getParameter("files")[0] && e.getParameter("files")[0];
            var r = s.name;
            var l = e.getSource().getItems();
            for (var o = 0; o < l.length; o++) {
                if (r == l[o].getFileName()) {
                    var n = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
                    i.success(n, {
                        title: "Information"
                    });
                    e.getSource().removeItem(o);
                    return
                }
            }
            m = [];
            p = this;
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        handleFileSelect: function(e) {
            var t;
            var i = [];
            var a = 0;
            var s = e.getParameters().files;
            for (var r = 0; r < s.length; r++) {
                var l = s[r];
                var o = new FileReader;
                var n = a;
                var d = l.name;
                var g = l.type;
                if (g === "image/jpeg") {
                    t = ".JPG"
                } else if (g === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                    t = ".xlsx"
                } else if (g === "application/kswps") {
                    t = ".PDF"
                } else {
                    t = g
                }
                o.onload = function(e) {
                    var a;
                    if (!e) {
                        a = o.content
                    } else {
                        a = e.target.result
                    }
                    var s = btoa(a);
                    var r = {
                        Linum: n.toString(),
                        Fname: d.toString(),
                        Ftype: t.toString(),
                        Fdata: s,
                        MimeType: g
                    };
                    i.push(r);
                    m.push(i);
                    var l = p.getView().getModel("AttachmentModel");
                    var h = l.getData();
                    h.push(r)
                }
                ;
                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function(e) {
                        var t = "";
                        var a = this;
                        var s = new FileReader;
                        s.onload = function(e) {
                            var i = new Uint8Array(s.result);
                            var r = i.byteLength;
                            for (var l = 0; l < r; l++) {
                                t += String.fromCharCode(i[l])
                            }
                            a.content = t;
                            $(a).trigger("onload")
                        }
                        ;
                        s.readAsArrayBuffer(e);
                        m.push(i)
                    }
                }
                o.readAsBinaryString(l);
                a = a + 1
            }
        },
        handleSaveAttachments: function(e) {
            this.custattacharray.push({
                path: this.path
            });
            var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            var i = t.FUEl.files[0];
            var a = this.getView().getModel();
            if (this.doctype === "Photograph of applicant") {
                if (i.type.substring(0, 5) !== "image") {
                    var s = "Please select a valid image";
                    var r = !!p.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(s, {
                        styleClass: r ? "sapUiSizeCompact" : ""
                    });
                    return
                }
                var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
                var i = t.FUEl.files[0];
                var l = URL.createObjectURL(i);
                this.image.setSrc(l)
            }
            var o = [];
            o.push(i);
            var n = this.getView().getModel("DPLocalMDL").getProperty("/Pernr");
            t.setValue("");
            this._AttacmentDialog.close();
            this.getView().getModel("AttachModel").setProperty(this.path + "/FileName", o[0].name);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableDelete", true);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableAttach", false)
        },
        submitAttachments: function() {
            var e = [];
            var t = this.getView().getModel("AttachmentModel").getData();
            var i = this.getView().byId("UploadCollection").getItems();
            var a = this.getView().getModel("DPoData");
            if (i.length > 0) {
                for (var s = 0; s < t.length; s++) {
                    var r = t[s];
                    r.childarray = [];
                    for (var l = 0; l < i.length; l++) {
                        var o = i[l];
                        if (r.FileName === o.getFileName()) {
                            r.childarray.push(o);
                            e.push(r)
                        }
                    }
                }
                for (var s in e) {
                    this.slug = e[s].Pernr + "|" + this.RequestId + "|" + e[s].FileName;
                    var n = {
                        "x-csrf-token": a.getSecurityToken(),
                        slug: this.slug
                    };
                    jQuery.ajax({
                        type: "POST",
                        url: a.sServiceUrl + "/Attachment",
                        headers: n,
                        cache: false,
                        contentType: false,
                        processData: false,
                        data: e[s],
                        async: true,
                        success: function(e, t) {
                            var i = e
                        },
                        error: function(e, t) {
                            var e = e
                        }
                    })
                }
            }
        },
        onAddAttach: function() {
            var e = this.getView().getModel("AttachModel").getData();
            if (e === undefined) {
                this.getView().getModel("AttachModel").setData([])
            }
            e.DocumentTypes.push({
                DocumentType: "Others",
                EnableAttach: true,
                FileName: "",
                EnableDelete: false
            });
            this.getView().getModel("AttachModel").setData(e)
        },
        onDeleteAttach: function() {
            var e = this.getView().byId("UploadCollection").getSelectedItem().getBindingContext("AttachModel").getPath().split("/")[2];
            var t = this.getView().byId("UploadCollection").getSelectedItem().getBindingContext("AttachModel").getObject().DocumentType;
            if (t == "Others") {
                var i = this.getView().getModel("AttachModel");
                var a = i.getData();
                a.DocumentTypes.splice(e, 1);
                this.getView().getModel("AttachModel").setData(a)
            } else {
                var s = "Mandatory documents can't be deleted";
                var r = !!this.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(s, {
                    styleClass: r ? "sapUiSizeCompact" : ""
                })
            }
        },
        onPressDownload: function(e) {
            this.path = e.getSource().getBindingContext("oClaimHistoryModel").getPath();
            var t = this.getView().getModel("oClaimHistoryModel").getProperty(this.path + "/RequestId");
            var i = t.substring(16, 23);
            var a = this.getView().getModel("DPoData").sServiceUrl;
            var s = a + "/AttachmentSet(Pernr='" + i + "',RequestId='" + t + "',FileName='SANCTION_LETTER.PDF')/$value";
            window.open(s)
        }
    })
});
sap.ui.predefine("zterminalreq/controller/familyPension.controller", ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageBox", "sap/m/Dialog", "sap/m/Label", "sap/m/Text", "sap/m/Input", "sap/m/Button", "sap/m/library", "sap/m/UploadCollectionParameter", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "zterminalreq/model/formatter"], function(e, t, a, i, s, o, r, l, n, d, h, p, g) {
    "use strict";
    var c, u, m = [];
    return e.extend("zterminalreq.controller.familyPension", {
        onInit: function() {
            u = this;
            var e = {
                Attachments: []
            };
            var t = new sap.ui.model.json.JSONModel([]);
            var a = new sap.ui.model.json.JSONModel({
                DocumentTypes: [{
                    DocumentType: "Photograph of the Applicant",
                    EnableDelete: false
                }, {
                    DocumentType: "Copy of Death Certificate of Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Copy of PPO of Pensioner",
                    EnableDelete: false
                }, {
                    DocumentType: "Copy of PAN Card or ADHAR card ",
                    EnableDelete: false
                }, {
                    DocumentType: "Others",
                    EnableDelete: false
                }]
            });
            this.getView().setModel(a, "AttachModel");
            this.getView().setModel(t, "AttachmentModel");
            this.getOwnerComponent().getRouter().getRoute("familyPension").attachPatternMatched(this._onObjectMatched, this)
        },
        onChangeSection: function(e) {
            var t = e.getSource().getSelectedKey();
            if (t == "History") {
                this.getView().byId("idSubmit").setVisible(false);
                this.getView().byId("idSave").setVisible(false);
                this.getView().byId("idCancel").setVisible(false)
            } else {
                this.getView().byId("idSubmit").setVisible(true);
                this.getView().byId("idSave").setVisible(true);
                this.getView().byId("idCancel").setVisible(true)
            }
        },
        _onObjectMatched: function() {
            this.refreshData();
            ["idApprel"].forEach(function(e, t) {
                u.getView().byId(e).attachBrowserEvent("keydown", function(e) {
                    if (e.keyCode !== 13) {
                        e.preventDefault()
                    }
                })
            })
        },
        onValueHelpWithSuggestionsRequestedBranch: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.BranchValueHelp", this);
            this.getView().addDependent(this._oValueHelpDialogBranch);
            this.EmpInput = e.getSource();
            this._oValueHelpDialogBranch.open()
        },
        onValueHelpWithSuggestionsRequested: function(e) {
            this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
            this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag", "zterminalreq.Fragment.ValueHelpDialogFilterbarWithSuggestions", this);
            this.getView().addDependent(this._oValueHelpDialog);
            this.EmpInput = e.getSource();
            this._oValueHelpDialog.open();
            this.CompanyCode = e.getSource().getValue();
            sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            this.branch = "N";
            this.zone = "N";
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onSearch: function(e) {
            var t = e.mParameters.query;
            this.CompanyCode = t;
            if (this.CompanyCode === "") {
                this.CompanyCode = "*"
            }
            var a = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBox: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
            if (e === true) {
                this.branch = "Y"
            } else {
                this.branch = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        fnSelectCheckBoxzone: function() {
            var e = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
            if (e === true) {
                this.zone = "Y"
            } else {
                this.zone = "N"
            }
            var t = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
            this._oValueHelpDialog.setModel(this.oValueHelpModel);
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZCDS_C_HR_PERNR_F4" + t,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        handleValueHelpSelected: function(e) {
            var t = e.getParameter("selectedItem");
            this.EmpInput.setValue(t.getBindingContext().getObject().PERNR)
        },
        onConfirm: function(e) {
            this.getView().byId("idPFNo").setValue(e.getSource().getBindingContext().getProperty("PERNR"));
            this._oValueHelpDialog.destroy()
        },
        onConfirmBranch: function(e) {
            this.getView().byId("idAppBranchNo").setValue(e.getSource().getBindingContext().getProperty("Zbbranch"));
            this.getView().byId("idAppBranchName").setValue(e.getSource().getBindingContext().getProperty("ZbranchText"));
            this._oValueHelpDialogBranch.destroy()
        },
        fnCancel: function() {
            this._oValueHelpDialog.destroy();
            this.CompanyCode = "*";
            this.branch = "N";
            this.zone = "N"
        },
        onChangePernr: function(e) {
            var t = e.getSource().getValue();
            if (isNaN(t)) {
                var a = !!u.getView().$().closest(".sapUiSizeCompact").length;
                e.getSource().setValueState("Error");
                var i = this.oResourceBundle.getText("validNumberError");
                sap.m.MessageBox.error(i, {
                    styleClass: a ? "sapUiSizeCompact" : ""
                })
            } else {
                e.getSource().setValueState("None")
            }
        },
        onPressDownload: function(e) {
            this.path = e.getSource().getBindingContext("oClaimHistoryModel").getPath();
            var t = this.getView().getModel("oClaimHistoryModel").getProperty(this.path + "/RequestId");
            var a = t.substring(16, 23);
            var i = this.getView().getModel("FPoData").sServiceUrl;
            var s = i + "/AttachmentSet(Pernr='" + a + "',RequestId='" + t + "',FileName='SANCTION_LETTER.PDF',ApproverLevel='3')/$value";
            window.open(s)
        },
        onPressApply: function() {
            this.getView().byId("idApply").setEnabled(false);
            var e = this.getView().byId("idPFNo").getValue();
            sap.ui.core.BusyIndicator.show();
            this.getView().getModel("FPoData").read("/PensionSet(RequestId='',Pernr='" + e + "')", {
                urlParameters: {
                    $expand: "PensionAttachment"
                },
                success: function(e, a) {
                    this.getView().byId("idHistory").setVisible(true);
                    if (e.ApplicantAdhaarNo) {
                        e.ApplicantAdhaarNo = Number(e.AApplicantAdhaarNo).toString()
                    }
                    sap.ui.core.BusyIndicator.hide();
                    c = new t(e);
                    this.getView().setModel(c, "FPLocalMDL");
                    c.setDefaultBindingMode("TwoWay");
                    c.setSizeLimit("10000");
                    var i = new sap.ui.model.json.JSONModel(e.PensionAttachment.results);
                    u.getView().byId("UploadCollection").setModel(i);
                    this.getView().byId("UploadCollection").setVisible(true);
                    var s = e.Pernr.substring(3);
                    this.getView().byId("idPernr").setValue(s);
                    this.getView().byId("idRetirementDate").setDateValue(e.RetirementDate);
                    this.getView().byId("idDeathDate").setDateValue(e.PensionerDateOfDeath);
                    this.getView().byId("idAppDob").setDateValue(e.ApplicantDateOfBirth);
                    this.getView().byId("idEnterPF").setVisible(false);
                    this.getView().byId("idApplication").setVisible(true);
                    this.getView().byId("idCheckbox").setVisible(true);
                    this.getView().byId("idSubmit").setVisible(true);
                    this.getView().byId("idSave").setVisible(true);
                    this.getView().byId("idCancel").setVisible(true);
                    var o = [];
                    var r = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                    o.push(r);
                    this.getView().getModel("FPoData").read("/ClaimHistorySet", {
                        filters: o,
                        success: function(e, t) {
                            var a = new sap.ui.model.json.JSONModel(e.results);
                            this.getView().setModel(a, "oClaimHistoryModel")
                        }
                        .bind(this),
                        error: function(e, t) {}
                    })
                }
                .bind(this),
                error: function(e, t) {
                    sap.ui.core.BusyIndicator.hide();
                    this.getView().byId("idApply").setEnabled(true);
                    var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    var i = JSON.parse(e.responseText).error.message.value;
                    sap.m.MessageBox.error(i, {
                        styleClass: a ? "sapUiSizeCompact" : ""
                    })
                }
                .bind(this)
            })
        },
        onAfterRendering: function() {
            this.getView().byId("idHistory").setVisible(false);
            this.getView().byId("idAppDob").setMaxDate(new Date);
            this.getView().getModel("oGlobalModel").setProperty("/PageName", "Application for conversion to Family Pension");
            this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            this.custattacharray = [];
            this.image = this.getView().byId("image");
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false);
            if (sap.ushell) {
                var e = sap.ushell.Container.getService("UserInfo").getUser().getId();
                this.requestedBy = e.substring(2, 7)
            } else {
                this.requestedBy = "10331"
            }
            this.getView().byId("UploadCollection").setVisible(false);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idCheckbox").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().getModel("FPoData").read("/ZhrSrchBranchSet", {
                success: function(e) {
                    var t = new sap.ui.model.json.JSONModel(e.results);
                    u.getView().setModel(t, "oBranchModel")
                },
                error: function(e) {}
            })
        },
        onSubmit: function() {
            if (this.validateData() && this.validateAttachments()) {
                this.Type = "S";
                this.onCreateRequest()
            }
        },
        onSave: function() {
            this.Type = "D";
            this.onCreateRequest()
        },
        onPressPreview: function() {
            this.Type = "P";
            this.onCreateRequest()
        },
        onChangedate: function(e) {
            var t = e.getParameter("valid");
            if (!t) {
                sap.m.MessageBox.show("Enter a valid Resignation date to proceed");
                e.getSource().setValueState("Error");
                return
            } else {
                e.getSource().setValueState("None")
            }
        },
        validateData: function() {
            var e = this.getView().byId("idPFNo").getValue();
            if (e) {
                if (isNaN(e)) {
                    var t = this.oResourceBundle.getText("ValidPernrError");
                    var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(t, {
                        styleClass: a ? "sapUiSizeCompact" : ""
                    });
                    this.getView().byId("idPFNo").setValueState("Error");
                    return false
                } else {
                    var i = false;
                    ["idDeathDate", "idAppName", "idAppAddr", "idAppCity", "idAppPin", "idAppRel", "idAppDob", "idAppMobile", "idAppAccount", "idAppBranchNo", "idAppBranchName"].every(function(e) {
                        if (u.getView().byId(e).getValue() == null || u.getView().byId(e).getValue() == "") {
                            u.getView().byId(e).setValueState("Error");
                            var t = u.oResourceBundle.getText("validateError");
                            var a = !!u.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.error(t, {
                                styleClass: a ? "sapUiSizeCompact" : ""
                            });
                            i = true;
                            return false
                        }
                    });
                    if (!i) {
                        return true
                    }
                }
            } else {
                this.getView().byId("idPFNo").setValueState("Error");
                var a = !!u.getView().$().closest(".sapUiSizeCompact").length;
                var t = this.oResourceBundle.getText("PernrError");
                sap.m.MessageBox.error(t, {
                    styleClass: a ? "sapUiSizeCompact" : ""
                });
                return false
            }
        },
        validateAttachments: function() {
            var e = this.getView().getModel("AttachModel").getData();
            var t = false;
            for (var a in e.DocumentTypes) {
                if (e.DocumentTypes[a].DocumentType == "Photograph of the Applicant" || e.DocumentTypes[a].DocumentType == "Copy of Death Certificate of Pensioner" || e.DocumentTypes[a].DocumentType == "Copy of PPO of Pensioner" || e.DocumentTypes[a].DocumentType == "Copy of PAN Card or ADHAR card ") {
                    if (!e.DocumentTypes[a].FileName) {
                        t = true;
                        var i = "Please attach the " + e.DocumentTypes[a].DocumentType;
                        var s = !!u.getView().$().closest(".sapUiSizeCompact").length;
                        sap.m.MessageBox.error(i, {
                            styleClass: s ? "sapUiSizeCompact" : ""
                        });
                        break
                    }
                }
            }
            if (t === false) {
                return true
            }
        },
        onChangeInput: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        onChangeKYC: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        onChangeEmail: function(e) {
            if (e.getSource().getValue()) {
                e.getSource().setValueState("None")
            }
        },
        onChangeInputNumber: function(e) {
            var t = e.getSource().getValue();
            if (t) {
                if (isNaN(t)) {
                    var a = !!u.getView().$().closest(".sapUiSizeCompact").length;
                    e.getSource().setValueState("Error");
                    var i = this.oResourceBundle.getText("validNumberError");
                    sap.m.MessageBox.error(i, {
                        styleClass: a ? "sapUiSizeCompact" : ""
                    })
                } else {
                    e.getSource().setValueState("None")
                }
            }
        },
        dateForSap: function(e) {
            var t = new Date(e);
            var a = t.getUTCHours();
            var i = t.getUTCMinutes() + 1;
            var s = t.getUTCSeconds() + 1;
            var o = "";
            var r = "";
            var l = "";
            var n = "";
            var d = "";
            var h = "";
            r = t.getFullYear();
            l = t.getMonth();
            n = t.getDate();
            if (l < 10) {
                d = +l + 1;
                if (d < 10) {
                    d = "0" + d
                }
            } else
                d = "" + (+l + 1);
            if (n < 10)
                h = "0" + n;
            else
                h = "" + n;
            o = r + "-" + d + "-" + h;
            var p = o + "T" + a + ":" + i + ":" + s;
            return p
        },
        onCreateRequest: function() {
            this.getView().getModel("FPLocalMDL").setProperty("/RequestType", this.Type);
            var e = sap.ui.core.format.DateFormat.getDateTimeInstance({
                pattern: "yyyyMMddHHmmss"
            });
            var t = this.getView().byId("idPFNo").getValue();
            if (!this.RequestId) {
                this.RequestId = "FP" + e.format(new Date) + t
            }
            var a = this.getView().getModel("FPLocalMDL");
            var i = new sap.ui.model.json.JSONModel;
            var s = a.getJSON();
            i.setJSON(s);
            var o = this.getView().byId("UploadCollection");
            var r = o.getItems().length;
            var l = r + " file(s)";
            var n = o.getItems();
            var d = this.getView().getModel("AttachmentModel");
            var h = d.getData();
            var p = [];
            for (var g in h) {
                var c = {
                    Pernr: t,
                    RequestId: this.RequestId,
                    FileName: h[g].Fname,
                    Value: h[g].Fdata,
                    MimeType: h[g].MimeType,
                    ApproverLevel: "0"
                };
                p.push(c)
            }
            i.oData.PensionAttachment = p;
            i.oData.RequestId = this.RequestId;
            i.oData.RequestedByPernr = this.requestedBy;
            if (!i.oData.ApplicantBranchIfsc) {
                i.oData.ApplicantBranchIfsc = "MAHB0000001"
            }
            i.oData.ApplicantDateOfBirth = this.dateForSap(this.getView().byId("idAppDob").getDateValue());
            i.oData.RetirementDate = this.getView().byId("idRetirementDate").getDateValue();
            i.oData.PensionerDateOfDeath = this.dateForSap(this.getView().byId("idDeathDate").getDateValue());
            var u = new sap.m.BusyDialog;
            u.open();
            this.getView().getModel("FPoData").setUseBatch(false);
            this.getView().getModel("FPoData").create("/PensionSet", i.oData, {
                success: function(e, t) {
                    u.close();
                    var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    if (this.Type === "S") {
                        sap.m.MessageBox.success("Request " + this.RequestId + " has been successfully submitted", {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        });
                        var i = [];
                        var s = new sap.ui.model.Filter("Pernr",sap.ui.model.FilterOperator.EQ,e.Pernr);
                        i.push(s);
                        this.getView().getModel("FPoData").read("/ClaimHistorySet", {
                            filters: i,
                            success: function(e, t) {
                                var a = new sap.ui.model.json.JSONModel(e.results);
                                this.getView().setModel(a, "oClaimHistoryModel")
                            }
                            .bind(this),
                            error: function(e, t) {}
                        });
                        this.refreshData();
                        this.getView().byId("idApply").setEnabled(true)
                    } else if (this.Type === "D") {
                        sap.m.MessageBox.success("The information you have entered has been saved successfully", {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        })
                    }
                }
                .bind(this),
                error: function(e, t) {
                    u.close();
                    if (JSON.parse(e.responseText).error.innererror.errordetails.length > 0) {
                        a = JSON.parse(e.responseText).error.innererror.errordetails[0].message
                    } else {
                        var a = $(e.responseText).find("message").first().text()
                    }
                    sap.m.MessageBox.error(a)
                }
                .bind(this)
            })
        },
        refreshData: function() {
            if (this.getView().getModel("FPLocalMDL")) {
                this.getView().getModel("FPLocalMDL").setData()
            }
            this.getView().byId("UploadCollection").setVisible(false);
            this.getView().byId("idDeathDate").setDateValue(null);
            this.getView().byId("idAppDob").setDateValue(null);
            this.getView().getModel("AttachmentModel", []);
            var e = this.getView().getModel("AttachModel").getData();
            for (var t in e) {
                e.FileName = ""
            }
            this.getView().byId("idEnterPF").setVisible(true);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idCheckbox").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idApply").setEnabled(true);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            if (this.image) {
                this.image.setSrc(null)
            }
        },
        onPressCancel: function() {
            this.getView().byId("idPFNo").setValue("");
            this.image.setSrc(null);
            this.getView().byId("UploadCollection").setVisible(false);
            this.getView().byId("idEnterPF").setVisible(true);
            this.getView().byId("idApplication").setVisible(false);
            this.getView().byId("idCheckbox").setVisible(false);
            this.getView().byId("idSubmit").setVisible(false);
            this.getView().byId("idApply").setVisible(true);
            this.getView().byId("idApply").setEnabled(true);
            this.getView().byId("idSave").setVisible(false);
            this.getView().byId("idCancel").setVisible(false);
            this.getView().getModel("AttachmentModel").setData([]);
            var e = this.getView().getModel("AttachModel").getData();
            for (var t in e.DocumentTypes) {
                e.DocumentTypes[0].FileName = "";
                e.DocumentTypes[0].EnableDelete = false;
                e.DocumentTypes[0].EnableAttach = true
            }
            this.getView().getModel("AttachModel").setData(e);
            this.getView().byId("idDelete").setEnabled(false);
            ["idDeathDate", "idAppName", "idAppAddr", "idAppCity", "idAppPin", "idAppRel", "idAppDob", "idAppMobile", "idAppAccount", "idAppBranchNo", "idAppBranchName", "idCheckbox"].every(function(e) {
                u.getView().byId(e).setValue("")
            })
        },
        onChangePfno: function(e) {
            var t = e.getSource().getValue();
            if (!isNaN(t)) {
                this.getView().byId("idPFNo").setValueState("None");
                this.getView().getModel("FPoData").read("/PensionSet(RequestId='',Pernr='" + t + "')", {
                    urlParameters: {
                        $expand: "PensionAttachment"
                    },
                    success: function(e, t) {
                        this.getView().getModel("FPLocalMDL").setData(e);
                        this.getView().byId("idRetirementDate").setDateValue(e.RetirementDate);
                        this.getView().byId("idDeathDate").setDateValue(e.PensionerDateOfDeath);
                        this.getView().byId("idAppDob").setDateValue(e.ApplicantDateOfBirth);
                        this.getView().getModel("AttachmentModel", e.PensionAttachment.results)
                    }
                    .bind(this),
                    error: function(e, t) {
                        var a = !!this.getView().$().closest(".sapUiSizeCompact").length;
                        var i = JSON.parse(e.responseText).error.message.value;
                        sap.m.MessageBox.error(i, {
                            styleClass: a ? "sapUiSizeCompact" : ""
                        })
                    }
                    .bind(this)
                })
            } else {
                var a = this.oResourceBundle.getText("ValidPernrError");
                sap.m.MessageBox.error(a, {
                    styleClass: bCompact ? "sapUiSizeCompact" : ""
                });
                this.getView().byId("idPFNo").setValueState("Error")
            }
        },
        onPressPrevious: function() {
            this.getOwnerComponent().getRouter().navTo("Pension")
        },
        handleFullScreen: function() {
            var e = "MidColumnFullScreen";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(false);
            this.getView().byId("idExitFull").setVisible(true)
        },
        handleExitFullScreen: function() {
            var e = "TwoColumnsMidExpanded";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e);
            this.getView().byId("idFull").setVisible(true);
            this.getView().byId("idExitFull").setVisible(false)
        },
        handleClose: function() {
            var e = "OneColumn";
            this.getView().getModel("oGlobalModel").setProperty("/Layout", e)
        },
        onFileDeleted: function(e) {
            this.deleteItemById(e.getParameter("documentId"))
        },
        onStartUpload: function(e) {
            var t = this.getView().byId("UploadCollection");
            var a = t.getItems().length;
            if (a > 0) {
                t.upload()
            }
        },
        onBeforeUploadStarts: function(e) {
            var t = new d({
                name: "slug",
                value: e.getParameter("fileName")
            });
            e.getParameters().addHeaderParameter(t)
        },
        onUploadComplete: function(e) {
            var t = e.getParameter("files")[0].fileName;
            var a = this.getView().byId("UploadCollection");
            for (var i = 0; i < a.getItems().length; i++) {
                if (a.getItems()[i].getFileName() === sUploadedFileName) {
                    a.removeItem(a.getItems()[i]);
                    break
                }
            }
        },
        onSelectChange: function(e) {
            var t = this.getView().byId("UploadCollection");
            t.setShowSeparators(e.getParameters().selectedItem.getProperty("key"))
        },
        onAttachmentPress: function(e) {
            var t = e.getSource();
            var a = new sap.m.UploadCollectionParameter({
                name: "x-csrf-token",
                value: "securityTokenFromModel"
            });
            t.addHeaderParameter(a);
            var i = e.getParameter("files")[0] && e.getParameter("files")[0];
            var s = i.name;
            m = [];
            u = this;
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        submitAttachments: function() {
            var e = [];
            var t = this.getView().getModel("AttachmentModel").getData();
            var a = this.getView().byId("UploadCollection").getItems();
            var i = this.getView().getModel("FPoData");
            if (a.length > 0) {
                for (var s = 0; s < t.length; s++) {
                    var o = t[s];
                    o.childarray = [];
                    for (var r = 0; r < a.length; r++) {
                        var l = a[r];
                        if (o.FileName === l.getFileName()) {
                            o.childarray.push(l);
                            e.push(o)
                        }
                    }
                }
                for (var s in e) {
                    this.slug = e[s].Pernr + "|" + this.RequestId + "|" + e[s].FileName;
                    var n = {
                        "x-csrf-token": i.getSecurityToken(),
                        slug: this.slug
                    };
                    jQuery.ajax({
                        type: "POST",
                        url: i.sServiceUrl + "/AttachmentSet",
                        headers: n,
                        cache: false,
                        contentType: false,
                        processData: false,
                        data: e[s],
                        async: true,
                        success: function(e, t) {
                            var a = e
                        },
                        error: function(e, t) {
                            var e = e
                        }
                    })
                }
            }
        },
        onPressAttach: function(e) {
            this.doctype = e.getSource().getBindingContext("AttachModel").getObject().DocumentType;
            this.path = e.getSource().getBindingContext("AttachModel").getPath();
            var t = this.getView().getModel("AttachModel").getProperty(this.path).Attachment;
            if (t === "true") {
                var a = !!u.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error("Allow only one Attachment", {
                    styleClass: a ? "sapUiSizeCompact" : ""
                });
                return
            }
            if (!this._AttacmentDialog) {
                this._AttacmentDialog = sap.ui.xmlfragment("Attach", "zterminalreq.Fragment.CustomAttachments", this);
                this.getView().addDependent(this._AttacmentDialog)
            }
            this._AttacmentDialog.open()
        },
        handleCloseAttachments: function() {
            var e = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            e.setValue("");
            this._AttacmentDialog.close()
        },
        onChangeFile: function(e) {
            var t = e.getSource();
            m = [];
            u = this;
            if (window.File && window.FileReader && window.FileList && window.Blob) {
                this.handleFileSelect(e)
            } else {}
        },
        handleFileSelect: function(e) {
            var t;
            var a = [];
            var i = 0;
            var s = e.getParameters().files;
            for (var o = 0; o < s.length; o++) {
                var r = s[o];
                var l = new FileReader;
                var n = i;
                var d = r.name;
                var h = r.type;
                if (h === "image/jpeg") {
                    t = ".JPG"
                } else if (h === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                    t = ".xlsx"
                } else if (h === "application/kswps") {
                    t = ".PDF"
                } else {
                    t = h
                }
                l.onload = function(e) {
                    var i;
                    if (!e) {
                        i = l.content
                    } else {
                        i = e.target.result
                    }
                    var s = btoa(i);
                    var o = {
                        Linum: n.toString(),
                        Fname: d.toString(),
                        Ftype: t.toString(),
                        Fdata: s,
                        MimeType: h
                    };
                    a.push(o);
                    m.push(a);
                    var r = u.getView().getModel("AttachmentModel");
                    var p = r.getData();
                    p.push(o)
                }
                ;
                if (FileReader.prototype.readAsBinaryString === undefined) {
                    FileReader.prototype.readAsBinaryString = function(e) {
                        var t = "";
                        var i = this;
                        var s = new FileReader;
                        s.onload = function(e) {
                            var a = new Uint8Array(s.result);
                            var o = a.byteLength;
                            for (var r = 0; r < o; r++) {
                                t += String.fromCharCode(a[r])
                            }
                            i.content = t;
                            $(i).trigger("onload")
                        }
                        ;
                        s.readAsArrayBuffer(e);
                        m.push(a)
                    }
                }
                l.readAsBinaryString(r);
                i = i + 1
            }
        },
        handleSaveAttachments: function(e) {
            this.custattacharray.push({
                path: this.path
            });
            var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
            var a = t.FUEl.files[0];
            var i = this.getView().getModel();
            if (this.doctype === "Photograph of the Applicant") {
                if (a.type.substring(0, 5) !== "image") {
                    var s = "Please select a valid image";
                    var o = !!u.getView().$().closest(".sapUiSizeCompact").length;
                    sap.m.MessageBox.error(s, {
                        styleClass: o ? "sapUiSizeCompact" : ""
                    });
                    return
                }
                var t = sap.ui.core.Fragment.byId("Attach", "UploadCollection");
                var a = t.FUEl.files[0];
                var r = URL.createObjectURL(a);
                this.image.setSrc(r)
            }
            var l = [];
            l.push(a);
            var n = this.getView().getModel("FPLocalMDL").getProperty("/Pernr");
            t.setValue("");
            this._AttacmentDialog.close();
            this.getView().getModel("AttachModel").setProperty(this.path + "/FileName", l[0].name);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableDelete", true);
            this.getView().getModel("AttachModel").setProperty(this.path + "/EnableAttach", false)
        },
        onDeleteFile: function(e) {
            var t = e.getSource().getBindingContext("AttachModel").getPath();
            var a = this.getView().getModel("AttachmentModel");
            var i = a.getData();
            for (var s in i) {
                var o = this.getView().getModel("AttachModel").getProperty(t + "/FileName");
                if (i[s].Fname === o) {
                    i.splice(s, 1)
                }
            }
            this.getView().getModel("AttachModel").setProperty(t + "/FileName", "");
            this.getView().getModel("AttachModel").setProperty(t + "/EnableDelete", false);
            this.getView().getModel("AttachModel").setProperty(t + "/EnableAttach", true)
        },
        fnCancelBranch: function() {
            this._oValueHelpDialogBranch.destroy()
        },
        onSearchBranchDescription: function(e) {
            var t = e.mParameters.newValue.toUpperCase();
            var a = [];
            a.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "ZbranchText",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onSearchBranch: function(e) {
            var t = e.mParameters.newValue;
            var a = [];
            a.push(new sap.ui.model.Filter({
                filters: [new sap.ui.model.Filter({
                    path: "Zbbranch",
                    operator: sap.ui.model.FilterOperator.Contains,
                    value1: t
                })]
            }));
            sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                path: "/ZhrSrchBranchSet",
                filters: a,
                template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                templateShareable: false
            })
        },
        onAddAttach: function() {
            var e = this.getView().getModel("AttachModel").getData();
            if (e === undefined) {
                this.getView().getModel("AttachModel").setData([])
            }
            e.DocumentTypes.push({
                DocumentType: "Others",
                EnableAttach: true,
                FileName: "",
                EnableDelete: false
            });
            this.getView().getModel("AttachModel").setData(e)
        },
        onDeleteAttach: function() {
            var e = this.getView().byId("UploadCollection").getSelectedItem().getBindingContext("AttachModel").getPath().split("/")[2];
            var t = this.getView().byId("UploadCollection").getSelectedItem().getBindingContext("AttachModel").getObject().DocumentType;
            if (t == "Others") {
                var a = this.getView().getModel("AttachModel");
                var i = a.getData();
                i.DocumentTypes.splice(e, 1);
                this.getView().getModel("AttachModel").setData(i)
            } else {
                var s = "Mandatory documents can't be deleted";
                var o = !!this.getView().$().closest(".sapUiSizeCompact").length;
                sap.m.MessageBox.error(s, {
                    styleClass: o ? "sapUiSizeCompact" : ""
                })
            }
        }
    })
});
sap.ui.predefine("zterminalreq/model/formatter", ["sap/ui/core/format/DateFormat"], function(t) {
    "use strict";
    var r = {
        dateFormat: function(t) {
            var r;
            if (t === "0000-00-00" || t === "    -  -  " || t === undefined) {
                r = null
            } else {
                var e = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "dd/MM/yyyy"
                });
                r = e.format(t)
            }
            return r
        },
        monthFormat: function(t) {
            t = t.substr(0, 2) + "/" + t.substr(2, 6);
            return t
        },
        status: function(t) {
            switch (t) {
            case "P":
                return "Pending";
            case "A":
                return "Approved";
            case "R":
                return "Rejected"
            }
        },
        zeroFormat: function(t) {
            if (Number(t).toString() !== "0") {
                return Number(t).toString()
            } else {
                return ""
            }
        }
    };
    return r
}, true);
sap.ui.predefine("zterminalreq/model/models", ["sap/ui/model/json/JSONModel", "sap/ui/Device"], function(e, n) {
    "use strict";
    return {
        createDeviceModel: function() {
            var i = new e(n);
            i.setDefaultBindingMode("OneWay");
            return i
        }
    }
});
sap.ui.require.preload({
    "zterminalreq/Fragment/BranchValueHelp.fragment.xml": '<core:FragmentDefinition xmlns="sap.m" xmlns:core="sap.ui.core"><Dialog contentWidth="30rem" title="Branch"><Label text ="Branch" class="sapUiSmallMarginBegin"/><Input id="idSrchPf" class="sapUiTinyMargin" width="20rem"  change="onSearchBranch"></Input><Label/><Label text ="Branch Description" class="sapUiSmallMarginBegin"/><Input id="idSPf" class="sapUiTinyMargin " width="20rem"  change="onSearchBranchDescription"></Input><Table noDataText="{i18n>No Data}" growing="true" growingThreshold="20" class="sapUiMediumMarginTop" growingScrollToLoad="true" \n\t id="idtable"\n\t\titems="{/f}" ><ColumnListItem id="template" press="onConfirmBranch" type="Active"><cells><Text text="{Zbbranch}"/><Text text="{ZbranchText}"/></cells></ColumnListItem><columns><Column width="5rem"><header><Text text="Branch"/></header></Column><Column width="6rem"><header><Text text="Branch Description"/></header></Column></columns></Table><endButton ><Button text="Cancel" type="Emphasized" press="fnCancelBranch"></Button></endButton></Dialog></core:FragmentDefinition>\n',
    "zterminalreq/Fragment/CustomAttachments.fragment.xml": '<core:FragmentDefinition xmlns="sap.m" xmlns:core="sap.ui.core" xmlns:unified="sap.ui.unified" xmlns:form="sap.ui.layout.form"><Dialog title="Upload Attachment"  contentWidth="35%" ><Panel><form:SimpleForm id="SimpleFormChange354" editable="true" layout="ColumnLayout" \n\t\t\t\tlabelSpanS="12" adjustLabelSpan="false"  columnsXL="1" columnsL="1" columnsM="1"\n\t\t\t\tsingleContainerFullSize="false"><form:content><Label text="File" labelFor="UploadCollection"/><unified:FileUploader id="UploadCollection" name="myFileUpload" uploadUrl="upload/" tooltip="Choose file to be uploaded"\n\t\t\t\t\t\tuploadComplete="handleUploadComplete"  fileType="pdf,jpg,png" change="onChangeFile"/></form:content></form:SimpleForm></Panel><buttons><Button text="{i18n>Attach}" icon="sap-icon://accept" type="Accept" press="handleSaveAttachments"/><Button text="{i18n>Cancel}" icon="sap-icon://cancel" type="Reject" press="handleCloseAttachments"/></buttons></Dialog></core:FragmentDefinition>',
    "zterminalreq/Fragment/SwitchUserDialog.fragment.xml": '<core:FragmentDefinition xmlns="sap.m"\n  xmlns:core="sap.ui.core"\n  xmlns:layout="sap.ui.layout"\n  xmlns:f="sap.ui.layout.form"><Dialog id="idSwitchUser" title="Switch User"><content><f:SimpleForm ><f:content><Label text="Employee Id"/><Input id="idSwitchUserInput" placeholder="Employee PF No ..." showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequested"\n\t\t\t\t\t\tshowValueHelp="true" value=""   width="100%"/></f:content></f:SimpleForm></content><beginButton><Button text="{i18n>Ok}" press="onSwitchUserOk" type="Emphasized"></Button></beginButton><endButton><Button text="{i18n>Cancel}" press="onSwitchUserCancel" type="Emphasized"></Button></endButton></Dialog></core:FragmentDefinition>',
    "zterminalreq/Fragment/ValueHelpDialogFilterbarWithSuggestions.fragment.xml": '<core:FragmentDefinition xmlns="sap.m" xmlns:core="sap.ui.core"><Dialog contentWidth="30rem" title="Employee PF No"><SearchField id="idSrchPf" class="sapUiResponsiveMargin" width="20rem"  search="onSearch"></SearchField><HBox ><CheckBox id="idBranchchk" select="fnSelectCheckBox" text="Branch Specific"  class="sapUiTinyMargin sapUiResponsiveMargin"/><CheckBox id="idZonechk" select="fnSelectCheckBoxzone" text="Zone Specific"  class="sapUiTinyMargin sapUiResponsiveMargin"/></HBox><Table noDataText="{i18n>No Data}" growing="true" growingThreshold="20" growingScrollToLoad="true" \n\t id="idtable"\n\t\titems="{/ZCDS_C_HR_PERNR_F4}" ><ColumnListItem id="template" press="onConfirm" type="Active"><cells><Text text="{PERNR}"/><Text text="{NAME}"/><Text text="{BRANCH}"/><Text text="{ZZONE}"/><Text text="{CADRE}"/></cells></ColumnListItem><columns><Column width="5rem"><header><Text text="PF NO"/></header></Column><Column width="6rem"><header><Text text="Description"/></header></Column><Column width="6rem"><header><Text text="Branch Name"/></header></Column><Column width="5rem"><header><Text text="Zone"/></header></Column><Column width="5rem"><header><Text text="Cadre"/></header></Column></columns></Table><endButton ><Button text="Cancel" type="Emphasized" press="fnCancel"></Button></endButton></Dialog></core:FragmentDefinition>\n',
    "zterminalreq/i18n/i18n.properties": 'f# This is the resource bundle for zterminalbenefits\n\n#Texts for manifest.json\n\n#XTIT: Application name\nappTitle=Terminal Benefits\n\n#YDES: Application description\nappDescription=A Fiori application.\n#XTIT: Main view title\ntitle=Terminal Benefits\nSubmit=Submit\nSave=Save\nCancel=Cancel\nPreview=Preview\nPension=Pension\nPF=Provident fund\nGratuity=Provident fund / Gratuity\nPensionType=Pension Type\nMonthYear=Month and Year\nAdd=Add\nDelete=Delete\nCreateRequest=Pension Application\nRetirementDate=Retirement Date\nIdentificationText=BANK EMPLOYEE\'S PENSION IDENTIFICATION MARKS OF THE PENSIONER\nFPApplicationText=APPLICATION FOR CONVERSION TO FAMILY PENSION\nFPdeclaration=I hereby apply for Family Pension as per provisions of the Bank of Maharashtra(Employees\') Pension Regulations 1995 scheme and any amendments made thereafter.\nFPApplicationSubject=Reg:- Application for conversion to Family Pension\nApplicationText=APPLICATION FOR COMMUTATION OF PENSION WITHOUT MEDICAL EXAMINATION\nApplicationText2=(to be submitted within one year from the date of Retirement)\nSalutation=Dear Sir/Madam,\nPensionApplicationSubject=I retired/will retire from the bank\'s services with effect from\nPensionApplicationSubject2=date and have opted for bank\'s pension scheme. I desire to commute a fraction of my pension in accordance with the Maharashtra bank Employee\'s pension regulations, 1993 / I opt to draw my pension through the branch mentioned below. The necessary particulars are furnished below.\nFullName=Name In Full\nIdentification=Identification mark of Pensioner\nBranch=Branch\nFractionOfPension=Fraction of pension proposed to be commuted not exceeding 1/3rd thereof\nPresentAddress=Present Address\nDesignation= Designation at the time of retirement\nDepartment=Name of office /Department from where retired\nAccountNo=Pension A/c No.\nName=Name\nIdentificationMark=Identification Mark\nDOB=Date of Birth\nRelation=Relation with the Pensioner\nSpecimenSignature=Specimen Signature of Nominee\nGuardian=Name of the guardian in case of minor\nGuardianAddress=Address\nGuardianRelation=Relation\nNomineeMinor=Is Nominee Minor?\nActiveServiceYear = Qualifying Service\npapers=ALL PENSION PAPERS SHOULD BE ROUTED AND ATTESTED THROUGH REGIONAL OFFICE\nPrevious=Previous\nNoteText=Note: If an employee is on L.W.P during the last 10 Months , in that case, Month-wise No.of present days (last 300 days) should be reported.\nUndertakingText=In consideration of you having , at my request, agreed to make payment of Pension due to me every month by credit to my SB/C.A. pension account in my single name with you. I, the undersigned agree and undertake to refund or make good any amount to which I am not entitled or any amount which may be credited to my account in excess of the amount to which I am or would be entitled. I, further, undertake and agree to bind myself and my heirs, successors, executors and administrators to indemnify the bank from and (any loss suffered or incurred by the bank , in so crediting my pension to my account under the Bank of Maharashtra Employee\'s Pension Regulation 1995) scheme and to forthwith pay the same to the bank and also irrevocably  authorize the bank to recover the amount due, by debit to my said account or any account /deposits belonging to me in the possession of the bank.\nPFApplicationText=Application For Provident Fund and Gratuity\nPFApplicationText2=(Claim By Employee)\nPFApplicationSubject=SUB: Request for settlement of my claim for payment of PF and/or Gratuity\nPFSubjectText=I am due to retire/voluntary retire from the services of the bank with effect from \nPFSubjectText1=, on attaining superannuation.\nPFSubjectText2=I have resigned from services of the bank with effect from\nPFSubjectText3=I therefore, request you to intimate the trustee of Employee Provident Fund and/ or gratuity fund to effect the payments due to me as early as possible.\nFor your ready reference, I give below my present information.\nPFSubjectText4=For your ready reference, I give below my present information.\nPAN=PAN Number\nPFAccountNo=Provident Fund Account Number\nPFAddress=Full Address for communication\nTelNo=Landline Number\nMobile=Mobile Number\nEmail=Email Id\nDob=Date of Birth\nDoj=Date of Joining\nDepBranch=Department/Branch/ Office where last served\nScaleDesg=Scale and Designation\nBasicPay=Basic Pay\nF.P.A=F.P.A./F.P.P\nP.Q.A=P.Q.A./P.Q.P\nD.A=D.A.\nC.C.A=C.C.A.\nH.R.A=H.R.A.\nSpecialAllowance=Special Allowance\nPFLoan=LOANS AGAINST P.F.\nHouseLoan=HOUSING LOAN\nVehicleLoan=VEHICLE LOAN\nEmployeeLoan=LOAN FROM MAHABANK EMPLOYEE CREDIT CO_OP SOCIETY\nConsumerLoan=CONSUMER LOAN\nCashLoan=EMPLOYEE CASH CREDIT\nEducationLoan=EDUCATION LOANS\nOtherLoan=OTHER LOAN IF ANY\nLoans=LOANS\nBalance=PRESENT BALANCE\nPensionBranch=Pension Branch\nSr.No=SERIAL NO\nAdvance=ADVANCES AGAINST\nSettlementText=I hereby agree to settle all the above dues immediately. In case of my other sources are insufficient to meet my liabilities. I further agree to pay the dues immediately on receipt of payment of E.P. fund and/or gratuity and /Or commutation of pension accumulations payable.\nPFDeclarationText=DECLARATION FROM THE RETIRED/RESIGNED EMPLOYEE FOR THE INVESTMENT OF RS.1 LAKH\nPFDeclarationText2=I hereby declare that the below mentioned information is submitted by me for income tax calculation purpose. I also declare that I shall be making investments as proposed below , before the stipulated date i.e, and shall submit the necessary proof thereof for the purpose of Bank\'s record.\nPFDeclarationText3=I further declare that any failure to invest such sums from my taxable income during the current financial year i.e, I shall be responsible for such lapse and action, if any, from the Income Tax Department for non deduction of tax at source. Also, if interest or penalty is levied due to such non compliance, I am prepared to pay such amount to the Bank.\n\nReqID=Request ID\nClaimRaiseDate=Claim Raised Date\nClaimMonth=Claim Month\nSanctionedAmount= Sanctioned Amount \nEligibleAmount=Eligible amount\nApprovalDate=Approval Date\nTerminalBenefitType=Terminal Benefit Type\nRequestStatus=Request Status\nCBSStatus=CBS Status\nRejectReason=Reject Reason\nValidPernrError=Please enter a valid PF No\nPernrError=Please enter PF No of the deceased employee\nRdateError=Please enter the Retirement Date to submit the request\ndeathDateError=Please enter the Date of Death to submit the request\nvalidateError=Please enter all the information to submit the request\nAttachmentError=Please upload all the necessary documents to submit the requests\nvalidNumberError=Enter a valid Number\nDeceasedName=Name of Deceased Pensioner\n\n##################Invalid pension ###########################\ntitleInvPension = Invalid Pension Application\ntEnFmode = Enter Full Screen Mode\ntExFMode = Exit Full Screen Mode\ntCCol = Close column\ntCadre = Cadre :\ntEmpNm = Employee NAME :\ntDob = Date of Birth :\ntZone = Zone :\ntBranch = Branch :\ntName = Name :\ntPFNo = PF Number :\ntlettAdd1 = The Chief Manager\ntlettAdd2  = Personnel Admin \ntlettAdd3  = Bank of Maharashtra \ntlettAdd4  = Central Office, \\u2018Lokmangal\\u2019 \ntlettAdd5  = PUNE \\u2013 411 005. \ntlettAdd6 = The Trustee\ntlettAdd7  = Bank of Maharashtra\ntlettAdd8  = Pension Fund\ntlettAdd9 = PUNE-411005\ntDecl1 =I desire to commute a fraction of my pension in accordance with Bank of Maharashtra (Employees) Pension Regulation, 1995.   An attested copy of my photograph is affixed on the application and an unattested copy is enclosed.  The necessary particulars are furnished below :- \ntDobServ = Date of birth (as per Bank\\u2019s Service Records) \ntDoR = Date of Retirement \ntCoP = Class of Pension \ntPref = Preference for station where medical examination is desired to take place.  \ntNmBranch = Name of the Branch from which monthly Pension / commutation desired \ntPlace= Place\ntAddress = Address\npfMan = Please enter PF number to Process\n\n#form 4\ntFormComp = ( This form to be completed by Applicant before approaching Doctor)\ntNmOfBankName= Name of the Bank    :  BANK OF MAHARASHTRA \ntDeclPens = Declaration by the Pensioner for facilitating Medical Examination by the Bank\\u2019s Medical Officer \ntDeclAppl = The applicant must complete this statement prior to his examination by the Bank\\u2019s Medical Officer and must sign the declaration appended thereto in the presence of Bank\\u2019s Medical Officer. \ntPartCular = Particulars regarding parents \ntPartCular1 = a)  Father\\u2019s age, if living & state of   health \ntPartCular2 = b) Father\\u2019s age at death & cause of   death \ntPartCular3 = c)  Mother\\u2019s age, if living & state of  health\ntPartCular4 = d) Mother\\u2019s age at death & cause of  death\ntGrant1 = Have you been considered for grant of invalid Pension ?  If so, state the ground thereof. \ntGrant2 = Have you been granted leave on medical certificate during the last 3 years of your service :  If so, state periods of leave & nature of illness. \ntGrant3 = Have you during the last 3 years period \ntGrant4 = (a) Suffered from any major illness requiring hospitalization ?  If so, the nature of illness & period of hospitalization may please be indicated \t\tO R \ntGrant5 = (b) Undergone any major surgical operation \ntGrant6 = (c) Loss or gained weight marked\ntGrant7 = (d)   Suffering from high/low blood pressure.\ntGrant8 = (e)   Suffering from heart attack or any heart disease\ntGrant9 = (f)  Suffering from diabetics\ntGrant10 =(g)  Have you taken any treatment continuously for one month for any disease ?  If yes, for what disease\n\ntDecApplicant = Declaration by the Applicant\ntBankMediOfficer = (to be signed in the presence of the Bank\\u2019s Medical Officer)\ntDecBelief = I declare all the above answers are to the most of my belief true and correct.\ntAware = I am fully aware that by willfully making a false statement or concealing a relevant fact, I shall incure the risk of losing the commutation.\ntASign = Applicant\\u2019s signature\ntSignMediOff = Signature of Bank Medical Officer OR  Doctor\\u2019s signature\ntattachDesc = Drop files or use the &quot;Add&quot; button to keep files ready for upload\n\n#####Claim History\nttitpage2 = Claim History\ntReqId = Req ID\ntClaimDt = Claim Raised Date\t\ntEliAmount = Eligible Amount\t\t\ntTerBen = Terminal Benefit Type\t\ntStatus = Satus\ntCBS = CBS Status\ntReject = Reject Reason\nAprovalDate = Approval Date\n\n####Errors\nErrorMan = Please fill mandatory details \nError = Error\nsucc1 = Penison Application with id \nsucc2 =  has been successfully submitted\nsucc3 =  has been successfully saved\nconfirmation= Cancel will erase all the unsaved data. Press \'OK\' to exit.\n\n####Deceased Pension\nDPApplicationSubject1=My\nDPApplicationSubject2=expired on\nDPApplicationSubject3=due to\n\nDPApplicationSubject4=I, therefore, request you to intimate the Trustees of Employees Provident and / or Gratuity Fund to effect the payments due to him / her as early as possible to me.\n\nDPApplicationSubject5=For your ready reference, I give below the required information:\n\nPanNumber=PAN Number\nMobileNumber=Mobile Number\nEmailid=Email id\nMaritalStatus=Marital Status\nJoiningCategory=Joining Category',
    "zterminalreq/manifest.json": '{"_version":"1.17.0","sap.app":{"id":"zterminalreq","type":"application","i18n":"i18n/i18n.properties","applicationVersion":{"version":"0.0.1"},"title":"{{appTitle}}","description":"{{appDescription}}","resources":"resources.json","sourceTemplate":{"id":"@sap/generator-fiori:basic","version":"1.17.6","toolsId":"a4afc602-d860-4236-8054-542baecc343a"},"dataSources":{"mainService":{"uri":"/sap/opu/odata/sap/ZTB_GW_PENSION_SRV/","type":"OData","settings":{"annotations":[],"localUri":"localService/mainService/metadata.xml","odataVersion":"2.0"}},"FPoData":{"uri":"/sap/opu/odata/sap/ZTB_GW_FAMILY_PENSION_SRV","type":"OData","settings":{"annotations":[],"localUri":"localService/metadata.xml","odataVersion":"2.0"}},"DPoData":{"uri":"/sap/opu/odata/sap/ZTB_GW_DECEASED_PENSION_SRV","type":"OData","settings":{"annotations":[],"localUri":"localService/metadata.xml","odataVersion":"2.0"}},"PFoData":{"uri":"/sap/opu/odata/sap/ZTB_GW_PF_GRATUITY_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"InvPenoData":{"uri":"/sap/opu/odata/sap/ZTB_GW_INVALID_PENSION_v2_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"LifeCertData":{"uri":"/sap/opu/odata/sap/ZTB_GW_LIFE_CERTIFICATE_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"PPOCertData":{"uri":"/sap/opu/odata/sap/ZTB_GW_PPO_CERTIFICATE_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"ValueHelpData":{"uri":"/sap/opu/odata/sap/ZCDS_C_HR_PERNR_F4_CDS","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"NominationData":{"uri":"/sap/opu/odata/sap/ZTB_NOMINATION_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}},"RetireeComData":{"uri":"/sap/opu/odata/sap/ZTB_GW_COMMU_RETIREE_SRV","type":"OData","settings":{"odataVersion":"2.0","localUri":"localService/metadata.xml"}}}},"sap.ui":{"technology":"UI5","icons":{"icon":"","favIcon":"","phone":"","phone@2":"","tablet":"","tablet@2":""},"deviceTypes":{"desktop":true,"tablet":true,"phone":true}},"sap.ui5":{"flexEnabled":false,"dependencies":{"minUI5Version":"1.71.0","libs":{"sap.ui.core":{},"sap.m":{},"sap.f":{}}},"contentDensities":{"compact":true,"cozy":true},"models":{"i18n":{"type":"sap.ui.model.resource.ResourceModel","settings":{"bundleName":"zterminalreq.i18n.i18n"}},"oGlobalModel":{"type":"sap.ui.model.json.JSONModel","settings":{},"preload":false},"":{"dataSource":"mainService","preload":true,"settings":{"synchronizationMode":"None","operationMode":"Server","autoExpandSelect":true,"earlyRequests":true,"groupId":"$direct"}},"FPoData":{"dataSource":"FPoData","preload":true},"DPoData":{"dataSource":"DPoData","preload":true},"PFoData":{"dataSource":"PFoData","preload":true},"invalidPension":{"dataSource":"InvPenoData","preload":true},"LifeCertData":{"dataSource":"LifeCertData","preload":true},"PPOCertData":{"dataSource":"PPOCertData","preload":true},"ValueHelpData":{"dataSource":"ValueHelpData","preload":true},"NominationData":{"dataSource":"NominationData","preload":true},"RetireeComData":{"dataSource":"RetireeComData","preload":true}},"resources":{"css":[{"uri":"css/style.css"}]},"routing":{"config":{"routerClass":"sap.f.routing.Router","viewType":"XML","async":true,"viewPath":"zterminalreq.view","controlAggregation":"beginColumnPages","clearControlAggregation":false,"controlId":"layout","bypassed":{"target":"Master"}},"routes":[{"name":"Master","pattern":"","target":"Master"},{"pattern":"Pension","name":"Pension","target":["Master","Pension"]},{"pattern":"crsPension","name":"crsPension","target":["Master","crsPension"]},{"pattern":"familyPension","name":"familyPension","target":["Master","familyPension"]},{"pattern":"deceasedPension","name":"deceasedPension","target":["Master","deceasedPension"]},{"pattern":"invalidPension","name":"invalidPension","target":["Master","invalidPension"]},{"pattern":"PF","name":"PF","target":["Master","PF"]},{"pattern":"LifeCertificate","name":"LifeCertificate","target":["Master","LifeCertificate"]},{"pattern":"PPOCertificate","name":"PPOCertificate","target":["Master","PPOCertificate"]},{"pattern":"Nomination","name":"Nomination","target":["Master","Nomination"]},{"pattern":"RetireeCom","name":"RetireeCom","target":["Master","RetireeCom"]}],"targets":{"Master":{"viewLevel":0,"viewId":"Master","viewName":"Master"},"Pension":{"viewName":"Pension","viewId":"Pension","controlAggregation":"midColumnPages"},"crsPension":{"viewName":"crsPension","viewId":"crsPension","controlAggregation":"midColumnPages"},"familyPension":{"viewName":"familyPension","viewId":"familyPension","controlAggregation":"midColumnPages"},"deceasedPension":{"viewName":"deceasedPension","viewId":"deceasedPension","controlAggregation":"midColumnPages"},"invalidPension":{"viewName":"invalidPension","viewId":"invalidPension","controlAggregation":"midColumnPages"},"PF":{"viewName":"PF","viewId":"PF","controlAggregation":"midColumnPages"},"LifeCertificate":{"viewName":"LifeCertificate","viewId":"LifeCertificate","controlAggregation":"midColumnPages"},"PPOCertificate":{"viewName":"PPOCertificate","viewId":"PPOCertificate","controlAggregation":"midColumnPages"},"Nomination":{"viewName":"Nomination","viewId":"Nomination","controlAggregation":"midColumnPages"},"RetireeCom":{"viewName":"RetireeCom","viewId":"RetireeCom","controlAggregation":"midColumnPages"}}},"rootView":{"viewName":"zterminalreq.view.View1","type":"XML","async":true,"id":"app"},"asyncHints":{"libs":[{"name":"sap.ui.core"},{"name":"sap.m"},{"name":"sap.f"}],"waitFor":[]},"flexBundle":false}}',
    "zterminalreq/view/App.view.xml": '<mvc:View controllerName="zterminalreq.controller.App"\n    xmlns:html="http://www.w3.org/1999/xhtml"\n    xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n    xmlns="sap.m"><App id="app"></App></mvc:View>\n',
    "zterminalreq/view/LifeCertificate.view.xml": '<mvc:View controllerName="zterminalreq.controller.LifeCertificate"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.ui.layout.form"\n  xmlns:uxap="sap.uxap"\n  xmlns="sap.m"\n  xmlns:layout="sap.ui.layout"\n  xmlns:core="sap.ui.core"\n  xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="Life Certificate Application" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" visible="{FPLocalMDL>/fullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" visible="{FPLocalMDL>/exitFullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }"/></headerContent><IconTabBar><items><IconTabFilter text="Application Request" key="Request"><VBox id="idEnterPF"><f:SimpleForm id="idPensionTypeform" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false"><f:content><Label text="Employee PF No" wrapping="true"/><Input id="idPFNo" type="Text" placeholder="Employee PF No ..." showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequested"\n\t\t\t\t\t\tshowValueHelp="true" value=""  change="onVHCostCtrChange"  width="40%" /></f:content></f:SimpleForm ><Label/><FlexBox alignContent="Center" alignItems="Center" justifyContent="Center"><Button id="idApply" text="Apply" press="onPressApply" type="Emphasized" class="sapUiSizeCompact" /><Button id="idEdit" text="Edit" press="onPressEdit" type="Emphasized" class="sapUiSizeCompact" /></FlexBox></VBox><VBox id="idApplication"  ><f:SimpleForm id="idPfDetails" visible="false" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n            " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false"><f:content><Label text="Name"/><Input id="idName" class="sapUiTinyMarginBottom" width="40%" editable="false"/><Label text="Pension Paying Branch"/><Input id="idBranch" width="40%" editable="false"/></f:content></f:SimpleForm ><VBox alignContent="Center" alignItems="Center" justifyContent="Center"><f:SimpleForm id="idLifeCertType" visible="false" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><RadioButtonGroup id="rbg2" columns="2" selectedIndex="2" select="fnChangeLifeCertificateType" class="sapUiTinyMarginBottom" visible="true"><RadioButton id="RB2-1" text="Life certificate for pensioner" /><RadioButton id="RB2-2" text="Life Certificate for Family" /></RadioButtonGroup></f:content></f:SimpleForm ></VBox><f:SimpleForm id="idLcModeCombo" visible="false" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><Label text="LC Mode"/><ComboBox id="idLcMode" width="14rem" selectionChange="fnChangeLife"><core:ListItem key="JEEVAN PRAMAN" text="JEEVAN PRAMAN"/><core:ListItem key="MANUAL SUBMISSION" text="MANUAL SUBMISSION" /></ComboBox></f:content></f:SimpleForm><f:SimpleForm visible="false" id="idJeevan" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:title><core:Title text="Jeevan Praman" /></f:title><f:content><Label text="Start Date" required="true"/><DatePicker id="idjpStartDate"  value="" width="12rem" displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy" change="fnChangeStartDate"/><Label text="End Date" required="true"/><DatePicker id="idjDate"   editable="false" displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy"  width="12rem"  /><Label text="LC Submission Date"/><DatePicker id="idjpLcSubDate" width="12rem" editable="false"/><Label text="Reference Number" required="true"/><Input id="idjpRefNum" value="" width="12rem" /></f:content></f:SimpleForm><f:SimpleForm visible="false" id="idManualSubmission" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:title><core:Title text="Jeevan Praman" /></f:title><f:content><Label text="Start Date" required="true"/><DatePicker id="idManStartDate" value="" width="12rem" displayFormat="dd/MM/yyyy"  valueFormat="dd-MM-yyyy" change="fnChangeStartDate"/><Label text="End Date" required="true"/><DatePicker id="idMaDate"  editable="false"  displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy" width="12rem" /><Label text="LC Submission Date"/><DatePicker id="idManLcSubDate" width="12rem" editable="false"/><Label text="Reference Number" required="true"/><Input id="idManRefNum" value="" width="12rem" /><Label text="Family Pensioner Date Of Birth" required="true"/><DatePicker id="idDob" value="" width="12rem" change="fnChangeDob" displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy"/><Label text="Family Pensioner Name" required="true"/><Input id="idNomName" value="" width="12rem" editable="false" /><Label text="Nominee Aadhar Number" /><Input id="idNomAAdhar" value="" width="12rem" change="onAadharValidate_Nominee"/><Label text="Relation With Pensioner" required="true"/><Input id="idRelationPens" value="" width="12rem" editable="false"/><Label text="Is nominee Minor" required="true"/><RadioButtonGroup id="idNominee" columns="2" selectedIndex="2" select="fnChangeNominee" class="sapUiMediumMarginBottom"><RadioButton id="idYes" text="YES" /><RadioButton id="idNo" text="NO" /></RadioButtonGroup></f:content></f:SimpleForm><f:SimpleForm visible="false" id="idGuardianDetails" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:title><core:Title text="Guardian Details" /></f:title><f:content><Label text="Name" /><Input id="idGuardName" value="" width="12rem"/><Label text="Relation" /><Input id="idGuarRelation" value="" width="12rem" /><Label text="Aadhar Number" /><Input  id="idGuardAadharNum" value="" width="12rem" change="onAadharValidate_Guardian"/><Label text="Contact Number" /><Input id="idGuardContNum" value="" width="12rem" change="onValidateContact"/></f:content></f:SimpleForm><f:SimpleForm visible="false" id="idManualDetails" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:title><core:Title text="Manual Submission" /></f:title><f:content><Label text="Start Date" required="true"/><DatePicker id="idManSubStartDate" value="" width="12rem"  displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy" change="fnChangeStartDate"/><Label text="End Date" required="true"/><DatePicker id="idMaEndDate" editable="false" displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy" width="12rem" /><Label text="LC Submission Date"/><DatePicker id="idManSubLcSubDate" width="12rem" editable="false"/><Label text="Pension Paying Branch Code"/><Input id="idBranchCode" value="" width="12rem" editable="false"/><Label text="Pension Paying Branch Name"/><Input id="idBranchName" value="" width="12rem" editable="false"/><Label text="Family Pensioner Date Of Birth" required="true"/><DatePicker id="idManualDob" value="" width="12rem" change="fnChangeDob" displayFormat="dd/MM/yyyy" valueFormat="dd-MM-yyyy"/><Label text="Family Pensioner Name" required="true"/><Input id="idManualNomName" value="" width="12rem" editable="false" /><Label text="Relation With Pensioner" required="true"/><Input id="idRelationManualPens" value="" width="12rem" editable="false"/><Label text="Officer PF No"/><Input  id="idOfficePFNo" value="" width="12rem" editable="false"/><Label text="Officer Name"/><Input id="idOfficeName" value="" width="12rem" editable="false"/><Label text="Officer Remark"/><TextArea id="idRemarks" value="" width="12rem" editable="true"/></f:content></f:SimpleForm></VBox><UploadCollection id="UploadCollection"\n                                   visible="false"\n                                    maximumFilenameLength="55"\n                                        maximumFileSize="10"\n                                        multiple="true"\n                                        sameFilenameAllowed="true"\n                                        instantUpload="false"\n                                        fileType="pdf,jpg"\n                                        noDataDescription="Drop files or use the &quot;Add&quot; button to keep files (PDF / JPG) ready for upload"\n                                        change="onAttachmentPress"\n                                        fileDeleted="onFileDeleted"\n                                        filenameLengthExceed="onFilenameLengthExceed"\n                                        fileSizeExceed="onFileSizeExceed"\n                                        typeMissmatch="onTypeMissmatch"\n                                        uploadComplete="onUploadComplete"\n                                        beforeUploadStarts="onBeforeUploadStarts"\n                                        uploadEnabled="true"></UploadCollection></IconTabFilter><IconTabFilter text="Request History" key="History"><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{historyMDL>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>PF Number}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Request Id}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Request Type}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Processed Date}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Approval Date}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Request Status}" wrapping="true"/></Column></columns><items><ColumnListItem><cells><Text text="{historyMDL>Pernr}"></Text><Text text="{historyMDL>RequestId}"/><Text text="{historyMDL>Type}"/><Text text="{path:\'historyMDL>ProcessedDate\', formatter:\'zterminalreq.model.formatter.dateFormat\'}"></Text><Text text="{path:\'historyMDL>ApprovalDate\', formatter:\'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{path:\'historyMDL>ReqStatus\',formatter:\'zterminalreq.model.formatter.status\'}"></Text></cells></ColumnListItem></items></Table></IconTabFilter></items></IconTabBar><footer><Bar design="Auto"><contentRight><Button id="idCancel" type="Emphasized" visible="false" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact"/><Button id="idSubmit" type="Emphasized" visible="false" text="{i18n>Submit}" press="fnFinalSubmit" class="sapUiSizeCompact"/></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/Master.view.xml": '<mvc:View controllerName="zterminalreq.controller.Master" xmlns="sap.m" xmlns:semantic="sap.m.semantic" xmlns:mvc="sap.ui.core.mvc"><semantic:MasterPage id="page" title="Terminal Benefits" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><semantic:content><Button id="idPension"  visible="{oGlobalModel>/visible}"  type="{MainLocalMDL>/PensionBtnType}" width="100%" press="onPressPension" text="{i18n>Pension}" /><Button id="idGratuity"  visible="{oGlobalModel>/visible}"  type="{MainLocalMDL>/GratuityBtnType}" width="100%" press="onPressGratuity" enabled="true" text="{i18n>Gratuity}" /><Button id="idLifeCertificate" visible="{oGlobalModel>/visible}" type="{MainLocalMDL>/LifeCertificateBtnType}" width="100%" press="onPressLifeCertificate" text="{i18n>LifeCertificate}" /><Button id="idPPOCertificate" type="{MainLocalMDL>/PPOCertificateBtnType}" width="100%" press="onPressPPOCertificate" text="{i18n>PPOCertificate}" /><Button id="idNomination" visible="{oGlobalModel>/visible}" type="{MainLocalMDL>/NominationBtnType}" width="100%" press="onPressNomination" text="Nomination" /><Button id="idRetCom" visible="{oGlobalModel>/visible}" type="{MainLocalMDL>/RetireeComBtnType}" width="100%" press="onPressRetireeCom" text="Retiree Commutation" /><Button id="idPLEncashonExit" visible="{oGlobalModel>/visible}" type="{MainLocalMDL>/PLExitBtnType}" width="100%" press="onPressPLEncashOnExit" text="PL Encashment on Exit" /><Button id="idBPSSanction" visible="{oGlobalModel>/visible}" type="{MainLocalMDL>/BPSBtnType}" width="100%" press="onPressBPSSanction" text="BPS Sanction Letter" /></semantic:content></semantic:MasterPage></mvc:View>\n',
    "zterminalreq/view/Nomination.view.xml": '<mvc:View controllerName="zterminalreq.controller.Nomination" xmlns:mvc="sap.ui.core.mvc" displayBlock="true" xmlns:f="sap.ui.layout.form" xmlns="sap.m" xmlns:uxap="sap.uxap" xmlns:layout="sap.ui.layout" xmlns:core="sap.ui.core" xmlns:semantic="sap.f.semantic" xmlns:t="sap.ui.table"><App id="app"><pages><Page id="page" showHeader="true" title="Nomination" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" id="idFull" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Accept" id="idExitFull" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }" /></headerContent><uxap:ObjectPageLayout\n                    navigate="onChangeSection"\n                    useIconTabBar="true"\n                    id="ObjectPageLayout"\n                    \n                    class="sapUiSizeCompact"\n                    showTitleInHeaderContent="true"\n                    alwaysShowContentHeader="false"\n                    preserveHeaderStateOnScroll="false"\n                    headerContentPinnable="true"\n                    isChildPage="true"\n                    enableLazyLoading="false"\n                ><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle><uxap:actions><Button id="idOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser" /><Button id="idSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser" /></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="Name: {NomHeaderMDL>/Ename}" /></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="Name: {NomHeaderMDL>/Ename}" /></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="PF NUMBER: {NomHeaderMDL>/Pernr}" wrapping="true" /></uxap:expandedContent><uxap:snappedContent><Title text="PF NUMBER: {NomHeaderMDL>/Pernr}" wrapping="true" /></uxap:snappedContent><uxap:actions /></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><FlexBox justifyContent="SpaceBetween"><Text text="Cadre: {NomHeaderMDL>/Cadre_T}" /><Text text="Branch: {NomHeaderMDL>/Branch_T}" /></FlexBox><FlexBox justifyContent="SpaceBetween"><Text text="Zone: {NomHeaderMDL>/Zone_T}" /><Text text="Date of Joining: {path:\'NomHeaderMDL>/JoiningDate\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'dd/MM/yyyy\', strictParsing: true , UTC: true}}" /></FlexBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="ObjectPageSection1" showTitle="false"><uxap:subSections><uxap:ObjectPageSubSection id="ObjectPageSubSection1"><uxap:blocks><VBox><Panel><Button id="idBtnEdit" type="Default" text="Edit" icon="sap-icon://edit" press="onPressEdit" class="sapUiSizeCompact" visible="{oGlobalModel>/Editable}" /><Bar><contentRight><Label /><Button id="idBtnAdd" type="Accept" text="Add" icon="sap-icon://add" press="onPressAdd" class="sapUiSizeCompact" visible="{oGlobalModel>/Visible}" /><Button id="idBtnDelete" type="Reject" text="Delete" icon="sap-icon://delete" press="onPressDelete" class="sapUiContentPadding" visible="{oGlobalModel>/Visible}" /><Label /></contentRight></Bar><ScrollContainer id="idsc" vertical="false" horizontal="true" focusable="true" width="100%"><Table id="idNominationTable" inset="false" growing="true" growingThreshold="10" items="{NomTableMDL>/}" mode="SingleSelectLeft" class="sapUiSizeCompact" sticky="ColumnHeaders"><headerToolbar><OverflowToolbar><content><Label text="Benefit Type" required="true" /><ComboBox id="idBenefitType" change="onChangeType" selectedKey="{NomHeaderMDL>/Subtype}" value="{NomHeaderMDL>/BenefitType}"><core:Item key="BGMR" text="BOM GMC Retiree" /><core:Item id="idBOMServing" key="BGMS" text="BOM GMC Serving" /><core:Item id="idGratuity" key="BNGR" text="Gratuity" /><core:Item id="idPF" key="BNPF" text="Provident Fund" /><core:Item key="IBAR" text="IBA Retiree" /><core:Item id="idIBAServing" key="IBAS" text="IBA Serving" /></ComboBox><ToolbarSpacer /></content></OverflowToolbar></headerToolbar><columns><Column minScreenWidth="Phone" demandPopin="true" width="8rem"><Text text="Nominee" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true" width="8rem"><Text text="Nominee\'s Address" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true" width="8rem"><Text text="Relation" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true" width="8rem"><Text text="Share" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true" width="8rem"><Text text="Guardian\'s Address" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Input id="idNominee" value="{NomTableMDL>Name}" editable="{oGlobalModel>/Visible}" maxLength="30"/><Input id="idNomAddress" value="{NomTableMDL>Naddress}" editable="{oGlobalModel>/Visible}" maxLength="60"/><Input id="idRealtion" value="{NomTableMDL>Relation}" editable="{oGlobalModel>/Visible}" maxLength="10" /><Input id="idShare" value="{NomTableMDL>Share}" editable="{oGlobalModel>/Visible}" maxLength="5"/><Input id="idGAddress" value="{NomTableMDL>Gaddress}" editable="{oGlobalModel>/Visible}" maxLength="60"/></cells></ColumnListItem></items></Table></ScrollContainer></Panel><MessageStrip id="idMessageupload" text="Only with File-Type as .PDF or .JPG" type="Warning"\n\t\t\t\t\t\t\t\t\t\t    showIcon="true" showCloseButton="false" visible="{oGlobalModel>/Visible}"/><UploadCollection\n                                            id="UploadCollection"\n                                            maximumFilenameLength="50"\n                                            maximumFileSize="10"\n                                            multiple="false"\n                                            sameFilenameAllowed="true"\n                                            instantUpload="false"\n                                            fileType="pdf,jpg"\n                                            noDataDescription="Drop files or use the &quot;Add&quot; button to keep files ready for upload"\n                                            change="onChange"\n                                            fileDeleted="onFileDeleted"\n                                            filenameLengthExceed="onFilenameLengthExceed"\n                                            fileSizeExceed="onFileSizeExceed"\n                                            typeMissmatch="onTypeMissmatch"\n                                            uploadComplete="onUploadComplete"\n                                            beforeUploadStarts="onBeforeUploadStarts" \n                                            uploadEnabled="true"\n                                            numberOfAttachmentsText="Nomination Form"\n                                            visible="{oGlobalModel>/Visible}"\n                                            /></VBox></uxap:blocks></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection></uxap:sections></uxap:ObjectPageLayout><footer><Bar id="bar" design="Auto"><contentMiddle /><contentRight><Button visible="{oGlobalModel>/Visible}" id="idBtnSubmit" type="Accept" text="Submit" press="onPressSubmit" class="sapUiSizeCompact" enabled="{oGlobalModel>/SubmitEnable}" /><Button visible="{oGlobalModel>/Visible}" id="idBtnCancel" type="Reject" text="Cancel" press="onPressCancel" class="sapUiSizeCompact" /></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/PF.view.xml": '<mvc:View controllerName="zterminalreq.controller.PF" xmlns:mvc="sap.ui.core.mvc" displayBlock="true" xmlns:f="sap.ui.layout.form" xmlns:uxap="sap.uxap" xmlns="sap.m" xmlns:layout="sap.ui.layout" xmlns:core="sap.ui.core" xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="{oGlobalModel>/PFTitle}" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" id="idFull" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Accept" id="idExitFull" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }" /></headerContent><uxap:ObjectPageLayout\n                \n                    navigate="onChangeSection"\n                    useIconTabBar="true"\n                    id="ObjectPageLayout"\n                    class="sapUiSizeCompact"\n                    showTitleInHeaderContent="true"\n                    alwaysShowContentHeader="false"\n                    preserveHeaderStateOnScroll="false"\n                    headerContentPinnable="true"\n                    isChildPage="true"\n                    enableLazyLoading="false"\n                ><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle><uxap:actions><Button id="idOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser" /><Button id="idSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser" /></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="Name: {PfLocalMDL>/Name}" /></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="Name: {PfLocalMDL>/Name}" class="color" /></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="PF NUMBER: {PfLocalMDL>/Pernr}" wrapping="true" /></uxap:expandedContent><uxap:snappedContent><Title text="PF NUMBER: {PfLocalMDL>/Pernr}" wrapping="true" /></uxap:snappedContent><uxap:actions /></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><HBox justifyContent="SpaceBetween"><FlexBox justifyContent="SpaceBetween"><VBox><HBox><Text text="Cadre: {PfLocalMDL>/Cadre}" /></HBox><HBox><Text text="Date of Birth: {PfLocalMDL>/Dob}" /></HBox></VBox></FlexBox><FlexBox justifyContent="End" alignItems="End"><VBox><HBox><Text id="idAppDate" /></HBox><HBox><Text id="idBranch" /></HBox></VBox></FlexBox></HBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="idGratuitySection" title="{oGlobalModel>/PFTitle}" showTitle="true"><uxap:subSections><uxap:ObjectPageSubSection id="idSub1"><VBox><f:SimpleForm\n                                            id="idPFDetailsform"\n                                            editable="true"\n                                            layout="ResponsiveGridLayout"\n                                            labelSpanXL="5"\n                                            labelSpanL="5"\n                                            labelSpanM="4"\n                                            labelSpanS="12"\n                                            adjustLabelSpan="false"\n                                            emptySpanXL="0"\n                                            emptySpanL="0"\n                                            emptySpanM="0"\n                                            emptySpanS="0"\n                                            columnsXL="1"\n                                            columnsL="1"\n                                            columnsM="1"\n                                            singleContainerFullSize="false"\n                                            class="formHiddenTitle"\n                                        ><f:content><Label labelFor="idRG" text="Applicant type" /><RadioButtonGroup id="idRG" select="onRadioButtonSelect" columns="2"><RadioButton id="idRB1" text="Employee" class="sapUiTinyMarginEnd" /><RadioButton id="idRB2" text="Claimant of deceased employee" /></RadioButtonGroup><Label text="{i18n>FullName}" wrapping="true" /><Input value="{PfLocalMDL>/Name}" editable="false" /><Label text="Superannuation/Exit date" /><DatePicker change="onResignationDate" width="50%" editable="false" displayFormat="dd/MM/yyyy" id="idResignationDate" visible="true" value="{path: \'PfLocalMDL>/Dos\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Label text="{i18n>PFAccountNo}" wrapping="true" /><Input value="{PfLocalMDL>/PfAccNo}" editable="false" /><Label text="{i18n>PAN}" wrapping="true" /><Input value="{PfLocalMDL>/PanNo}" editable="false" /><Label text="{i18n>PFAddress}" wrapping="true" /><Input value="{PfLocalMDL>/Address}" type="Text" editable="false" /><Label text="ExitType" wrapping="true" /><ComboBox id="idComboExit" selectedKey="{PfLocalMDL>/ExitType}" change="onComboChange"><items><core:Item key="" text="" /><core:Item key="Superannuation" text="Superannuation" /><core:Item key="VRS" text="VRS" /><core:Item key="CRS" text="CRS" /><core:Item key="Resignation" text="Resignation" /><core:Item key="Terminated" text="Terminated" /><core:Item key="Dismissed" text="Dismissed" /><core:Item key="Expired" text="Expired" /><core:Item key="Discharged" text="Discharged" /><core:Item key="Absconding" text="Absconding" /><core:Item key="Golden Shakehand" text="Golden Shakehand" /></items></ComboBox><Label text="{i18n>Mobile}" wrapping="true" /><Input value="{PfLocalMDL>/MobileNo}" type="Text" editable="false" /><Label text="{i18n>Dob}" wrapping="true" /><Input value="{PfLocalMDL>/Dob}" type="Text" editable="false" /><Label text="{i18n>Doj}" wrapping="true" /><Input value="{PfLocalMDL>/Doj}" type="Text" editable="false" /><Label text="{i18n>DepBranch}" wrapping="true" /><Input value="{PfLocalMDL>/BranchText}" editable="false" /><Label text="{i18n>ScaleDesg}" wrapping="true" /><Input value="{PfLocalMDL>/ScaleDesig}" editable="false" /></f:content></f:SimpleForm><f:SimpleForm\n                                            id="idPFDetailsform1"\n                                            title="Claimant of deceased employee"\n                                            editable="true"\n                                            visible="false"\n                                            layout="ResponsiveGridLayout"\n                                            labelSpanXL="5"\n                                            labelSpanL="5"\n                                            labelSpanM="4"\n                                            labelSpanS="12"\n                                            adjustLabelSpan="false"\n                                            emptySpanXL="0"\n                                            emptySpanL="0"\n                                            emptySpanM="0"\n                                            emptySpanS="0"\n                                            columnsXL="1"\n                                            columnsL="1"\n                                            columnsM="1"\n                                            singleContainerFullSize="false"\n                                            class="formHiddenTitle"\n                                        ><f:content><Label text="Name Of Applicant" required="true" wrapping="true" /><Input id="idNameApp" value="{PfLocalMDL>/ApplicantName}" change="onChangeInput" /><Label text="DOB of Applicant" /><DatePicker change="onDOBChange" width="50%" required="true" displayFormat="dd-MM-yyyy" id="idDob" dateValue="{PfLocalMDL>/ApplicantDob}" /><Label text="Relation with the employee" required="true" /><ComboBox id="idRCombo" selectedKey="{PfLocalMDL>/Relation}" change="onComboChange"><core:Item key="Spouse" text="Spouse" /><core:Item key="Son" text="Son" /><core:Item key="Daughter" text="Daughter" /><core:Item key="Father" text="Father" /><core:Item key="Mother" text="Mother" /><core:Item key="Father in law" text="Father in law" /><core:Item key="Mother in law" text="Mother in Law" /><core:Item key="Son in Law" text="Son in Law" /><core:Item key="Daughter in Law" text="Daughter in Law" /><core:Item key="Others" text="Others" /></ComboBox><Label text="Date of Death of Employee" required="true" /><DatePicker change="onDOBChange" width="50%" displayFormat="dd-MM-yyyy" id="idDeath" dateValue="{PfLocalMDL>/DeathDate}" /><Label text="PAN No. of claimant" wrapping="true" /><Input id="idPan" value="{PfLocalMDL>/PanNo2}" maxLength="10" change="onPanChange" /><Label text="Adhaar No. of claimant" wrapping="true" /><Input id="idAdhar" value="{PfLocalMDL>/AdharNo}" change="onClickAdhar" maxLength="12" /></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idSub2" title="Particulars of Last Drawn Salary"><VBox><f:SimpleForm\n                                            id="idLastDrawnSalaryForm"\n                                            editable="true"\n                                            layout="ResponsiveGridLayout"\n                                            labelSpanXL="5"\n                                            labelSpanL="5"\n                                            labelSpanM="4\n                    "\n                                            labelSpanS="12"\n                                            adjustLabelSpan="false"\n                                            emptySpanXL="0"\n                                            emptySpanL="0"\n                                            emptySpanM="0"\n                                            emptySpanS="0"\n                                            columnsXL="1"\n                                            columnsL="1"\n                                            columnsM="1"\n                                            singleContainerFullSize="false"\n                                            class="formHiddenTitle"\n                                        ><f:content><Label text="{i18n>MonthYear}" wrapping="true" /><Input editable="false" value="{path: \'PfLocalMDL>/MonthYear\', formatter: \'zterminalreq.model.formatter.monthFormat\'}" /><Label text="{i18n>BasicPay}" wrapping="true" /><Input value="{PfLocalMDL>/BasicPay}" editable="false" /><Label text="{i18n>F.P.A}" wrapping="true" /><Input value="{PfLocalMDL>/FpaFpp}" editable="false" /><Label text="{i18n>P.Q.A}" wrapping="true" /><Input value="{PfLocalMDL>/PqaPqp}" editable="false" /><Label text="{i18n>D.A}" wrapping="true" /><Input value="{PfLocalMDL>/Da}" editable="false" /><Label text="{i18n>C.C.A}" wrapping="true" /><Input value="{PfLocalMDL>/Cca}" editable="false" /><Label text="{i18n>H.R.A}" /><Input value="{PfLocalMDL>/Hra}" editable="false" /><Label text="{i18n>SpecialAllowance}" wrapping="true" /><Input value="{PfLocalMDL>/SpclAllow}" editable="false" /></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idSub3" title="Particulars of Loans Availed"><VBox><Panel><Table id="idLoansTable" inset="false" class="sapUiSizeCompact" mode="MultiSelect" items="{oLoansModel>/}"><headerToolbar><OverflowToolbar id="OverflowToolbar"><content><Title id="Title" text="" level="H4" /><ToolbarSpacer id="ToolbarSpacer" /><Button id="add" text="Add" icon="sap-icon://add" press="_onAddTabRow" type="Ghost" class="sapUiContentPadding" ariaDescribedBy="defaultButtonDescription genericButtonDescription"><layoutData><FlexItemData id="FlexItemData" growFactor="1" /></layoutData></Button><Button id="delete" text="Delete" icon="sap-icon://delete" press="_onDeleteTabrow" type="Reject" class="sapUiContentPadding" /></content></OverflowToolbar></headerToolbar><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="Loans/Advances Against" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Branch}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Present Balance" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Account No" wrapping="true" /></Column></columns><items><ColumnListItem><cells><ComboBox id="idtype" selectedKey="{oLoansModel>LoansAdvAg}" change="onActionType"><core:Item key="LOANS AGAINST PF" text="LOANS AGAINST PF" /><core:Item key="HOUSING LOAN" text="HOUSING LOAN" /><core:Item key="VEHICLE LOAN" text="VEHICLE LOAN" /><core:Item key="LOAN FROM MAHABANK EMPLOYEES CREDIT CO-OP SOCIETY" text="LOAN FROM MAHABANK EMPLOYEES CREDIT CO-OP SOCIETY" /><core:Item key="CONSUMER LOAN" text="CONSUMER LOAN" /><core:Item key="EMPLOYEES CASH CREDIT" text="EMPLOYEES CASH CREDIT" /><core:Item key="EDUCATION LOANS" text="EDUCATION LOANS" /><core:Item key="T.A BILLS" text="T.A BILLS" /><core:Item key="LFC BILLS" text="LFC BILLS" /><core:Item key="SALARY" text="SALARY" /><core:Item key="FESTIVAL" text="FESTIVAL" /><core:Item key="FURNITURE" text="FURNITURE ADVANCE" /><core:Item key="OTHERS IF ANY" text="OTHERS IF ANY" /></ComboBox><MultiInput id="idBranchSearch" showValueHelp="true" change="onChangeInput" valueHelpOnly="false" valueHelpRequest="handleBranchSet" value="{oLoansModel>Branch}" showSuggestion="true" /><Input type="Number" value="{oLoansModel>PresentBal}" change="onLoanBalanceChange" /><Input value="{oLoansModel>Account}" maxLength="11" change="onChangeInput"/></cells></ColumnListItem></items></Table><VBox><Text text="" /><Text text="Total period of leave without pay availed by the employee or period of suspension during the entire service due to which increment was postponed" class="bold" /><Table id="idLOPTable" fixedLayout="false" alternateRowColors="true" class="sapUiSizeCompact" mode="MultiSelect" items="{LOPModel>/}"><headerToolbar><OverflowToolbar><content><ToolbarSpacer /><Button id="idAddLOP" text="{i18n>Add}" type="Accept" icon="sap-icon://add" press="onAddLOPItem" /><Button id="idDeleteLOP" text="{i18n>Delete}" type="Reject" icon="sap-icon://delete" press="onDeleteLOPItem" /></content></OverflowToolbar></headerToolbar><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="Type" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="From Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="To Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="No.of Days" wrapping="true" /></Column></columns><items><ColumnListItem><cells><ComboBox selectedKey="{LOPModel>Type}"><core:Item key="Loss of Pay" text="Loss of Pay" /><core:Item key="Suspension" text="Suspension" /></ComboBox><DatePicker change="onChangedate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{LOPModel>Begda}" /><DatePicker change="onChangedate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{LOPModel>Endda}" /><Input value="{LOPModel>NoDays}" editable="false" /></cells></ColumnListItem></items></Table></VBox></Panel></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idSub4" title="Declaration"><VBox><CheckBox id="idFlag1" selected="{PfLocalMDL>/Flag1}" text="{i18n>SettlementText}" class="bold" wrapping="true" visible="true" select="onChangedeclaration" /><CheckBox id="idFlag2" selected="{PfLocalMDL>/Flag2}" text="I have submitted my pension application at process ahead" select="onchangeFlag2" /><CheckBox id="idFlag3" selected="{PfLocalMDL>/Flag3}" text="I want to avail my PL encashment as per eligibility" /><CheckBox id="idFlag4" selected="{PfLocalMDL>/Flag4}" text="I hereby attach the revised sanction letter for continuation of staff schematic loan after exit" /><UploadCollection\n                                            id="UploadCollection"\n                                            maximumFilenameLength="55"\n                                            items="{path:\'/\'}"\n                                            maximumFileSize="10"\n                                            multiple="false"\n                                            sameFilenameAllowed="false"\n                                            instantUpload="false"\n                                            fileType="pdf,jpg,docx"\n                                            noDataDescription="Drop files or use the &quot;Add&quot; button to keep files ready for upload"\n                                            change="onChange"\n                                            fileDeleted="onFileDeleted"\n                                            filenameLengthExceed="onFilenameLengthExceed"\n                                            fileSizeExceed="onFileSizeExceed"\n                                            typeMissmatch="onTypeMissmatch"\n                                            uploadComplete="onUploadComplete"\n                                            beforeUploadStarts="onBeforeUploadStarts"\n                                            uploadEnabled="true"\n                                        ><UploadCollectionItem documentId="" url="{Url}" mimeType="{MimeType}" fileName="{FileName}" enableEdit="false" enableDelete="true" visibleDelete="true" visibleEdit="false" selected="false" /></UploadCollection></VBox></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection><uxap:ObjectPageSection titleUppercase="false" title="Claim History" visible="{PfLocalMDL>/DetailsVisible}"><uxap:subSections><uxap:ObjectPageSubSection><uxap:blocks><VBox><Panel><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{oClaimHistoryModel>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ReqID}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ClaimRaiseDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Approved PF Amount" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Approved Gratuity Amount" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>AprovalDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Status}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Request Pending with PF No." /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="Sanction Letter" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Text text="{oClaimHistoryModel>RequestId}" /><Text wrapping="true" text="{path: \'oClaimHistoryModel>ClaimDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{oClaimHistoryModel>TotalPf}" /><Text text="{oClaimHistoryModel>TotalGratuity}" /><Text wrapping="true" text="{path: \'oClaimHistoryModel>ProcessedDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{path: \'oClaimHistoryModel>RequestStatus\', formatter: \'zterminalreq.model.formatter.status\'}" /><Text text="{oClaimHistoryModel>NextApprover}" /><Button id="iddownload" press="onPressDownload" icon="sap-icon://download" visible="{=${oClaimHistoryModel>RequestStatus}===\'A\' ? true : false}" /></cells></ColumnListItem></items></Table></Panel></VBox></uxap:blocks></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection></uxap:sections></uxap:ObjectPageLayout><footer><Bar design="Auto"><contentLeft><Button text="{i18n>Previous}" icon="sap-icon://close-command-field" id="idPrevious" type="Emphasized" class="leftMargin" press="onPressPrevious" /></contentLeft><contentMiddle /><contentRight><Button id="idNext" text="Next" type="Emphasized" press="onPressNext" icon="sap-icon://open-command-field" /><Button id="idCancel" type="Emphasized" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact" /><Button id="idSave" type="Emphasized" text="{i18n>Save}" press="onPressSave" class="sapUiSizeCompact" /><Button id="idSubmit" type="Emphasized" text="{i18n>Submit}" press="onPressSubmit" class="sapUiSizeCompact" /></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/PPOCertificate.view.xml": '<mvc:View controllerName="zterminalreq.controller.PPOCertificate"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.ui.layout.form"\n  xmlns:uxap="sap.uxap"\n  xmlns="sap.m"\n  xmlns:layout="sap.ui.layout"\n  xmlns:core="sap.ui.core"\n  xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="PPO Certificate Application" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" id="idFull" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" visible="{FoPPOMDL>/fullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Accept" id="idExitFull" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" visible="{FoPPOMDL>/exitFullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }"/></headerContent><uxap:ObjectPageLayout useIconTabBar="true" id="ObjectPageLayout" class="sapUiSizeCompact" showTitleInHeaderContent="true" alwaysShowContentHeader="false" preserveHeaderStateOnScroll="false" headerContentPinnable="true" isChildPage="true" enableLazyLoading="false"><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle><uxap:actions><Button id="idOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser"></Button><Button id="idSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser"></Button></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="Name: {oPPOMDL>/Name}" wrapping="true" /></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="Name: {oPPOMDL>/Name}" class="color" wrapping="true"/></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="PF NUMBER: {oPPOMDL>/Pernr}" wrapping="true"/></uxap:expandedContent><uxap:snappedContent><Title text="PF NUMBER: {oPPOMDL>/Pernr}" wrapping="true"/></uxap:snappedContent><uxap:actions></uxap:actions></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><HBox justifyContent="SpaceBetween"><FlexBox justifyContent="SpaceBetween"><VBox ><HBox ><Text text="Designation: {oPPOMDL>/Zcadre}" /></HBox><HBox ><Text text="Branch: {oPPOMDL>/Zbranch}" /></HBox></VBox></FlexBox><FlexBox justifyContent="End" alignItems="End"><VBox ><HBox ><Text text="Zone: {oPPOMDL>/Zzone}" /></HBox><HBox ><Text text="Account No: {oPPOMDL>/Accountno}" /></HBox></VBox></FlexBox></HBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="idPensionSection" showTitle="false"><uxap:subSections><uxap:ObjectPageSubSection><f:SimpleForm id="idPensionTypeform" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false"><f:content><VBox alignContent="Center" alignItems="Center"><Button icon="sap-icon://display" text="Display PPO Certificate" press="onPressDisplay"  type="Emphasized"/><Button icon="sap-icon://print" text="Download PPO Certificate" press="onPressDownload" type="Emphasized"/></VBox></f:content></f:SimpleForm></uxap:ObjectPageSubSection ></uxap:subSections></uxap:ObjectPageSection ></uxap:sections></uxap:ObjectPageLayout></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/Pension.view.xml": '<mvc:View controllerName="zterminalreq.controller.Pension"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.ui.layout.form"\n  xmlns:uxap="sap.uxap"\n  xmlns="sap.m"\n  xmlns:layout="sap.ui.layout"\n  xmlns:core="sap.ui.core"\n  xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="Pension Application" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" visible="{PensionLocalMDL>/fullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" visible="{PensionLocalMDL>/exitFullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }"/></headerContent><content><f:SimpleForm id="idPensionTypeform" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false"><f:content><Label text="{i18n>PensionType}" required="true" /><Select id="idPensionType" width="50%" change="onChangePensionType" selectedKey="{PensionLocalMDL>/PensionType}" items="{oPensionTypeModel>/PensionTypes}"><core:Item key="{oPensionTypeModel>PensionType}" text="{oPensionTypeModel>PensionType}" /></Select></f:content></f:SimpleForm><VBox alignContent="Center" alignItems="Center" justifyContent="Center"><Button text="Apply" press="onPressApply" type="Emphasized" class="sapUiSizeCompact" /></VBox></content></Page></pages></App></mvc:View>',
    "zterminalreq/view/RetireeCom.view.xml": '<mvc:View controllerName="zterminalreq.controller.RetireeCom" xmlns:mvc="sap.ui.core.mvc" displayBlock="true" xmlns:f="sap.ui.layout.form" xmlns:uxap="sap.uxap" xmlns="sap.m" xmlns:layout="sap.ui.layout" xmlns:core="sap.ui.core" xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="Retiree Commutation Requestor Application" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" id="idFull" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Accept" id="idExitFull" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }" /></headerContent><uxap:ObjectPageLayout navigate="onChangeSection" useIconTabBar="true" id="ObjectPageLayout" class="sapUiSizeCompact" showTitleInHeaderContent="true" alwaysShowContentHeader="false" preserveHeaderStateOnScroll="false" headerContentPinnable="true" isChildPage="true" enableLazyLoading="false"><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle><uxap:actions><Button id="idOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser" /><Button id="idSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser" /></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="Name: {oDataModel>/Name}" /></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="Name: {oDataModel>/Name}" class="color" /></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="PF NUMBER: {oDataModel>/Pernr}" wrapping="true" /></uxap:expandedContent><uxap:snappedContent><Title text="PF NUMBER: {oDataModel>/Pernr}" wrapping="true" /></uxap:snappedContent><uxap:actions /></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><HBox justifyContent="SpaceBetween"><FlexBox justifyContent="SpaceBetween"><VBox><HBox><Text text="Date of Birth: {path: \'oDataModel>/DateOfBirth\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /></HBox></VBox></FlexBox></HBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="idRetireeComSection" title="Retiree Commutation" showTitle="true"><uxap:subSections><uxap:ObjectPageSubSection id="idSub" title="Retiree Commutation"><VBox><f:SimpleForm\n                                            id="idRCDetailsform"\n                                            editable="true"\n                                            layout="ResponsiveGridLayout"\n                                            labelSpanXL="4"\n                                            labelSpanL="4"\n                                            labelSpanM="12"\n                                            labelSpanS="12"\n                                            adjustLabelSpan="false"\n                                            emptySpanXL="3"\n                                            emptySpanL="3"\n                                            emptySpanM="3"\n                                            emptySpanS="3"\n                                            columnsXL="1"\n                                            columnsL="1"\n                                            columnsM="1"\n                                            singleContainerFullSize="false"\n                                        ><f:content><Label/><Title textAlign="Center" text="Employee Details" class="sapUiTinyMarginBottom" /><Label text="Employee Age" wrapping="true" /><Input value="{oDataModel>/AgeNextBirth}" editable="false" /><Label text="Fraction of Commutation" /><Input value="{oDataModel>/CommuFranction}" editable="false" /><Label text="Fraction of Pension Proposed to be Commuted" required="true" wrapping="true" /><HBox><Input id="idNumerator" width="20%" class="fraction" value="{oDataModel>/Fraction1}" change="onChangeFraction"/><Text text="/" class="fraction1"/><Input id="idDenominator" width="20%" value="{oDataModel>/Fraction2}" change="onChangeFraction"/></HBox></f:content></f:SimpleForm><Label/><MessageStrip id="idMessageupload" text="If you\'re applying after one year from your retirement you must fill this data with an attachment." type="Warning" showIcon="true" showCloseButton="false" class="sapUiSmallMarginBottom sapUiSmallMarginTop"/><f:SimpleForm\n                                            id="idRCDetailsform1"\n                                            editable="true"\n                                            layout="ResponsiveGridLayout"\n                                            labelSpanXL="4"\n                                            labelSpanL="4"\n                                            labelSpanM="12"\n                                            labelSpanS="12"\n                                            adjustLabelSpan="false"\n                                            emptySpanXL="3"\n                                            emptySpanL="3"\n                                            emptySpanM="3"\n                                            emptySpanS="3"\n                                            columnsXL="1"\n                                            columnsL="1"\n                                            columnsM="1"\n                                            singleContainerFullSize="false"\n                                            ><f:content><Label text="Age as per Medical Certificate" wrapping="true" /><Input value="{oDataModel>/MedicalAge}"/></f:content></f:SimpleForm><Label text="Upload your Medical Certificate" /><UploadCollection\n                                                    id="idUploadMedCer"\n                                                    maximumFilenameLength="55"\n                                                    maximumFileSize="10"\n                                                    multiple="false"\n                                                    sameFilenameAllowed="false"\n                                                    instantUpload="false"\n                                                    fileType="pdf,jpg"\n                                                    noDataDescription="Drop files or Use the &quot;Add&quot; button to keep files (PDF / JPG) ready for upload"\n                                                    change="onAttachmentPress"\n                                                    uploadComplete="onUploadComplete"\n                                                    beforeUploadStarts="onBeforeUploadStarts"\n                                                    items="{AttachModel>/}"\n                                                    uploadUrl="{}"\n                                                    uploadEnabled="true"\n                                                ><items><UploadCollectionItem  press="onAttachItemOpen" fileName="{AttachModel>FileName}" deletePress="onDeleteFileItem" enableEdit="false" enableDelete="true" visibleDelete="true" visibleEdit="false" selected="false" /></items></UploadCollection></VBox></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection><uxap:ObjectPageSection titleUppercase="false" title="Claim History"><uxap:subSections><uxap:ObjectPageSubSection title="Claim History"><uxap:blocks><VBox><Panel><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{oHistoryModel>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ReqID}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ClaimRaiseDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Status}" /></Column></columns><items><ColumnListItem><cells><Text text="{oHistoryModel>Reqid}" /><Text wrapping="true" text="{path: \'oHistoryModel>ReqDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{path: \'oHistoryModel>ReqStatus\', formatter: \'zterminalreq.model.formatter.status\'}" /></cells></ColumnListItem></items></Table></Panel></VBox></uxap:blocks></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection></uxap:sections></uxap:ObjectPageLayout><footer><Bar design="Auto"><contentRight><Button id="idSubmit" type="Emphasized" text="Submit" press="onPressSubmit" class="sapUiSizeCompact" /></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/View1.view.xml": '<mvc:View controllerName="zterminalreq.controller.View1"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.f"\n  xmlns="sap.m"><App id="app"><f:FlexibleColumnLayout id="layout" layout="{oGlobalModel>/Layout}" backgroundDesign="Solid"></f:FlexibleColumnLayout></App></mvc:View>\n\n',
    "zterminalreq/view/crsPension.view.xml": '<mvc:View controllerName="zterminalreq.controller.crsPension"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.ui.layout.form"\n  xmlns:uxap="sap.uxap"\n  xmlns="sap.m"\n  xmlns:layout="sap.ui.layout"\n  xmlns:core="sap.ui.core"\n  xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="{oGlobalModel>/PageName}" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" visible="{PLocalMDL>/fullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" visible="{PLocalMDL>/exitFullScreen}" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }"/></headerContent><uxap:ObjectPageLayout navigate="onChangeSection" useIconTabBar="true" id="ObjectPageLayout" class="sapUiSizeCompact" showTitleInHeaderContent="true" alwaysShowContentHeader="false" preserveHeaderStateOnScroll="false" headerContentPinnable="true" isChildPage="true" enableLazyLoading="false"><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle><uxap:actions><Button id="idOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser"></Button><Button id="idSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser"></Button></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="Name: {PLocalMDL>/Name}"/></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="Name: {PLocalMDL>/Name}" class="color"/></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="PF NUMBER: {PLocalMDL>/Pernr}" wrapping="true"/></uxap:expandedContent><uxap:snappedContent><Title text="PF NUMBER: {PLocalMDL>/Pernr}" wrapping="true"/></uxap:snappedContent><uxap:actions></uxap:actions></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><HBox justifyContent="SpaceBetween"><FlexBox justifyContent="SpaceBetween"><VBox ><HBox ><Text text="Cadre: {PLocalMDL>/Cadre}" /></HBox><HBox ><Text text="Date of Birth: {PLocalMDL>/Dob}" /></HBox></VBox></FlexBox><FlexBox justifyContent="End" alignItems="End"><VBox ><HBox ><Text text="Zone: {PLocalMDL>/Zzone}" /></HBox><HBox ><Text text="Branch: {PLocalMDL>/Branch}" /></HBox></VBox></FlexBox></HBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="idPensionSection" title="{i18n>CreateRequest}" showTitle="true"><uxap:subSections><uxap:ObjectPageSubSection id="idPESub1"><VBox><f:SimpleForm id="idDetailsform" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" \n                      labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><Label text="{i18n>FullName}" wrapping="true"/><Input value="{PensionLocalMDL>/Name}" editable="false"/><Label text="{i18n>PresentAddress}" wrapping="true"/><Input value="{PensionLocalMDL>/Address}" type="Text" editable="false"/><Label text="{i18n>Designation}" wrapping="true"/><Input value="{PensionLocalMDL>/Designation}" editable="false"/><Label text="{i18n>Department}" wrapping="true"/><Input value="{PensionLocalMDL>/Department}" editable="false"/><Label text="{i18n>FractionOfPension}" wrapping="true" required="true"/><HBox><Input id="idNumerator" width="20%"  class="fraction" value="{PensionLocalMDL>/PensionFraction}" change="onChangeFraction"/><Text text="/" class="fraction1"/><Input id="idDenominator" width="20%" value="{PensionLocalMDL>/FractionPension2}" change="onChangeFraction"/></HBox><Label text="Branch where Pension/Commutation is desired" wrapping="true"/><Input id="idBranch" value="{PensionLocalMDL>/Branch}" editable="true" showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequestedBranch"\n\t\t\t\t\t              \tshowValueHelp="true"   change="onVHCostCtrChange" /><Label text="{i18n>AccountNo}" required="true" wrapping="true"/><Input id="idPensionAccount" value="{PensionLocalMDL>/AccountNo}" maxLength="11" change="onChangeAccount"/><Label text="{i18n>PanNumber}"/><Input id="idPancard" value="{PensionLocalMDL>/PanNo}" editable="false" maxLength="20"/><Label text="{i18n>MobileNumber}"/><Input id="idMobileNo" value="{PensionLocalMDL>/MobileNo}" editable="false" maxLength="20"/><Label text="{i18n>Emailid}"/><Input id="idEmailid" value="{PensionLocalMDL>/EmailId}" editable="false" maxLength="240"/><Label text="{i18n>MaritalStatus}"/><Input id="idMarritalStatus" value="{PensionLocalMDL>/MaritalStatus}" editable="false" maxLength="20"/><Label text="{i18n>Identification}" wrapping="true"/><Input value="{PensionLocalMDL>/IdentificationMarks}" editable="false"/><Label text="{i18n>JoiningCategory}" wrapping="true"/><Input value="{PensionLocalMDL>/ZempCategory}" editable="false"/><Label text="{i18n>Age relaxation }" wrapping="true"/><ComboBox value="{PensionLocalMDL>/AgeRelaxation}" editable="{PLocalMDL>/Edit}" visible="{PLocalMDL>/Edit}"><core:Item key="YES" text="YES" /><core:Item key="NO" text="NO" /></ComboBox><Label text="{i18n>ActiveServiceYear}" wrapping="true"/><Input value="{PensionLocalMDL>/ActiveServiceYear}" editable="false"/></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idPESub2"><VBox><VBox alignItems="Center"><Text text="{i18n>IdentificationText}" class="bold" /></VBox><f:SimpleForm id="idIdentificationForm" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" \n                      labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><Label text="Name of Pensioner" /><Input value="{PensionLocalMDL>/Name}" editable="false"/><Label text="Address of Pensioner"/><Input value="{PensionLocalMDL>/Address}" editable="false"/><Label text="PF No."/><Input value="{PensionLocalMDL>/Pernr}" editable="false"/><Label text="Identification Mark"/><Input value="{PensionLocalMDL>/IdentificationMarks}" editable="false" /><Label text="Name of the family Pensioner" required="false"/><Input id="idFamName" value="{PensionLocalMDL>/FamilyName}" change="onChangeInput"/><Label text="Relationship with Pensioner" required="false"/><ComboBox id="idRelation" value="{PensionLocalMDL>/FamilyRelation}" change="onChangeInput"><core:Item key="Spouse" text="Spouse" /><core:Item key="Son" text="Son" /><core:Item key="Daughter" text="Daughter" /><core:Item key="Father" text="Father" /><core:Item key="Mother" text="Mother" /></ComboBox><Label text="Family Pensioner Date of Birth" required="false"/><DatePicker id="idAge" displayFormat="dd.MM.yyyy" change="onChangeAge" dateValue="{path: \'PensionLocalMDL>/FamilyAge\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'dd/MM/yyyy\', strictParsing: true , UTC: true}}"/><Label text="Nominee Address" required="false"/><Input id="idNomAddr" value="{PensionLocalMDL>/Nomineeaddress}"/><Label text="Nominee Guardian\'s Address" required="false"/><Input id="idNomGuar" value="{PensionLocalMDL>/NomineeGuardianAddress}"/><Label id="idNomSharet" text="Nominee Share Percent" required="false"/><Input id="idNomShare" value="{PensionLocalMDL>/Shares1}" maxLength="3" enabled="true"/><Label text="Gender" required="false"/><ComboBox id="idGender" value="{PensionLocalMDL>/FamilyGender}" change="onChangeInput"><core:Item key="Male" text="Male" /><core:Item key="Female" text="Female" /></ComboBox><Label text="Physically Handicapped" required="false"/><ComboBox id="idPH" value="{PensionLocalMDL>/FamilyHandicap}" change="onChangeInput"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Employment Status" required="false"/><ComboBox id="idEmpStatus" change="onChangeInput" selectedKey="{PensionLocalMDL>/FamilyEmpStatus}"><core:Item key="" text="" /><core:Item key="Employed" text="Employed" /><core:Item key="Unemployed" text="Unemployed" /></ComboBox><Label text="Marital Status" required="false"/><ComboBox id="idFamMarStatus" selectedKey="{PensionLocalMDL>/FamilyMaritalStatus}" change="onChangeInput"><core:Item key="Married" text="Married" /><core:Item key="Single" text="Single" /><core:Item key="Divorced" text="Divorced" /><core:Item key="Separated" text="Separated" /><core:Item key="Widow" text="Widow" /></ComboBox><Label text="Identification Mark of Family pensioner" /><Input value="{PensionLocalMDL>/FamilyIdentificationMarks}" /><Label text="Family Pensioner is a bank employee" required="false"/><ComboBox id="idBankEmployeeSelect" change="onChangeBankEmployee" selectedKey="{PensionLocalMDL>/FamilyBomEmployee}"><core:Item key="No" text="No" /><core:Item key="Yes" text="Yes" /></ComboBox><Label text="PF No of Family pensioner" visible="{PLocalMDL>/IfBankEmployee}" required="false"/><Input id="idPFNo" value="{PensionLocalMDL>/FamilyPernr}" showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequested"\n\t\t\t\t\t\t            showValueHelp="true" visible="{PLocalMDL>/IfBankEmployee}" maxLength="8" type="Number"/><Label text="{i18n>NomineeMinor}" required="false"/><ComboBox id="idFamilyPensionerMinorSelect" change="onChangeFamilyMinority" selectedKey="{PensionLocalMDL>/FamilyIsMinor}"><core:Item key="No" text="No" /><core:Item key="Yes" text="Yes" /></ComboBox><Label text="{i18n>Guardian}" wrapping="true" visible="{PLocalMDL>/IsFamilyMinor}" required="false"/><Input id="idFGname" value="{PensionLocalMDL>/FamilyGuardianName}" visible="{PLocalMDL>/IsFamilyMinor}"/><Label text="{i18n>GuardianAddress}" wrapping="true" visible="{PLocalMDL>/IsFamilyMinor}" required="false"/><Input id="idFGAddress" value="{PensionLocalMDL>/FamilyGuardianAddress}" editable="true" visible="{PLocalMDL>/IsFamilyMinor}"/><Label text="{i18n>GuardianRelation}" wrapping="true" visible="{PLocalMDL>/IsFamilyMinor}" required="false"/><Input id="idFGRelation" value="{PensionLocalMDL>/FamilyGuardianRelation}" editable="true" visible="{PLocalMDL>/IsFamilyMinor}"/><Label text="Additional Nominee Name" required="false" visible="{oGlobalModel>/visible}"/><Input id="idNomName" value="{PensionLocalMDL>/ADDNOMINEENAME}"  visible="{oGlobalModel>/visible}"/><Label text="Additional Nominee Address" required="false"  visible="{oGlobalModel>/visible}"/><Input id="idNomAdd" value="{PensionLocalMDL>/AddNomineeAdd}"   visible="{oGlobalModel>/visible}"/><Label text="Additional Nominee Guardian s Address" required="false"  visible="{oGlobalModel>/visible}"/><Input id="idNomGuardName" value="{PensionLocalMDL>/ADDGUARDIANADDRESS}"   visible="{oGlobalModel>/visible}"/><Label text="Additional Nominee Relation" required="false"  visible="{oGlobalModel>/visible}"/><ComboBox id="idNomRelation" value="{PensionLocalMDL>/ADDNOMINEERELATION}" change="onChangeInput"  visible="{oGlobalModel>/visible}"><core:Item key="Spouse" text="Spouse" /><core:Item key="Son" text="Son" /><core:Item key="Daughter" text="Daughter" /><core:Item key="Father" text="Father" /><core:Item key="Mother" text="Mother" /></ComboBox><Label text="Additional Nominee Date of Birth" required="false" visible="{oGlobalModel>/visible}"/><DatePicker\n                            id="idNomDOB"\n                            value="{path: \'PensionLocalMDL>/NOMINEEDOB\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'dd/MM/yyyy\', strictParsing: true, UTC: true}}"\n                            valueFormat="dd.MM.yyyy"\n                            displayFormat="dd/MM/yyyy"\n                            visible="{oGlobalModel>/visible}"\n                        /><Label id="idAddNomShare" text="Additional Nominee Share Percent" required="false"  visible="{oGlobalModel>/visible}"/><Input id="idNomSharePer" value="{PensionLocalMDL>/Shares}" maxLength="3" visible="{oGlobalModel>/visible}" enabled="true"/><Label text="Additional Nominee Gender" required="false"  visible="{oGlobalModel>/visible}"/><ComboBox id="idAddNomGender" value="{PensionLocalMDL>/AddNomineeGender}" change="onChangeInput"  visible="{oGlobalModel>/visible}"><core:Item key="Male" text="Male" /><core:Item key="Female" text="Female" /></ComboBox><Label text="Additional Nominee Physically Handicapped" required="false" visible="{oGlobalModel>/visible}"/><ComboBox id="idAddNomPH" value="{PensionLocalMDL>/AddNomineeHandicap}" change="onChangeInput" visible="{oGlobalModel>/visible}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Additional Nominee Employment Status" required="false"  visible="{oGlobalModel>/visible}"/><ComboBox id="idAddNomEmpStatus" change="onChangeInput" selectedKey="{PensionLocalMDL>/AddnomineeEmpstatus}" visible="{oGlobalModel>/visible}"><core:Item key="" text="" /><core:Item key="Employed" text="Employed" /><core:Item key="Unemployed" text="Unemployed" /></ComboBox><Label text="Additional Nominee Marital Status" required="false"  visible="{oGlobalModel>/visible}"/><ComboBox id="idAddFamMarStatus" selectedKey="{PensionLocalMDL>/Addmaritalstatus}" change="onChangeInput"  visible="{oGlobalModel>/visible}"><core:Item key="Married" text="Married" /><core:Item key="Single" text="Single" /><core:Item key="Divorced" text="Divorced" /><core:Item key="Separated" text="Separated" /><core:Item key="Widow" text="Widow" /></ComboBox><Label text="Identification Mark of Additional Family pensioner" visible="{oGlobalModel>/visible}"/><Input value="{PensionLocalMDL>/Addnomineeidentificationmar}" visible="{oGlobalModel>/visible}"/><Label text="Additional Family Pensioner is a bank employee" required="false" visible="{oGlobalModel>/visible}"/><ComboBox id="idAddNomBankEmployeeSelect" change="onChangeAddBankEmployee" selectedKey="{PensionLocalMDL>/Addnomineebomemploye}" visible="{oGlobalModel>/visible}"><core:Item key="No" text="No" /><core:Item key="Yes" text="Yes" /></ComboBox><Label text="Additional PF No of Family pensioner" visible="{PLocalMDL>/AddIfBankEmployee}" required="false"/><Input id="idAddPFNo" value="{PensionLocalMDL>/ADDNOMIPERNR}" maxLength="8" type="Number" visible="{PLocalMDL>/AddIfBankEmployee}"/><Label text="Is Additional Nominee Minor?" required="false" visible="{oGlobalModel>/visible}"/><ComboBox id="idAddNomFamilyPensionerMinorSelect" change="onChangeAddFamilyMinority" selectedKey="{PensionLocalMDL>/Addnomineesminor}" visible="{oGlobalModel>/visible}"><core:Item key="No" text="No" /><core:Item key="Yes" text="Yes" /></ComboBox><Label text="Additional Name of the guardian in case of minor" wrapping="true" visible="{PLocalMDL>/AddIsFamilyMinor}" required="false"/><Input id="idFGnam" value="{PensionLocalMDL>/ADDNOMIGUARDNAME}" visible="{PLocalMDL>/AddIsFamilyMinor}"/><Label text="Additional Address" wrapping="true" visible="{PLocalMDL>/AddIsFamilyMinor}" required="false"/><Input id="idFGAddres" value="{PensionLocalMDL>/ADDADDRESS}" editable="true" visible="{PLocalMDL>/AddIsFamilyMinor}"/><Label text="Additional Relation" wrapping="true" visible="{PLocalMDL>/AddIsFamilyMinor}" required="false"/><Input id="idFGRelatio" value="{PensionLocalMDL>/ADDRELATION}" editable="true" visible="{PLocalMDL>/AddIsFamilyMinor}"/></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idPESub3"><VBox><VBox><Text text="Total period of leave without pay availed by the employee during the entire service due to which increment was postponed" class="bold" /><Table id="idLOPTable" fixedLayout="false" alternateRowColors="true" class="sapUiSizeCompact" mode="MultiSelect" items="{LOPModel>/}"><headerToolbar><OverflowToolbar><content><ToolbarSpacer /><Button id="idAddLOP" text="{i18n>Add}" type="Accept" icon="sap-icon://add" press="onAddLOPItem"></Button><Button id="idDeleteLOP" text="{i18n>Delete}" type="Reject" icon="sap-icon://delete" press="onDeleteLOPItem"></Button></content></OverflowToolbar></headerToolbar><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="Serial No" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="From Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="To Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="No.of Days" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Input value="{LOPModel>SrNo}" type="Number" width="8rem"/><DatePicker change="onChangedate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{LOPModel>FromDate}" /><DatePicker change="onChangedate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{LOPModel>ToDate}" /><Input value="{LOPModel>NoOfDays}" editable="false"/></cells></ColumnListItem></items></Table><Text text="" /><Text text="Total period of suspension(if applicable)" class="bold"/><Table id="idSuspTable" fixedLayout="false" alternateRowColors="true" class="sapUiSizeCompact" mode="MultiSelect" items="{SuspModel>/}"><headerToolbar><OverflowToolbar><content><ToolbarSpacer /><Button id="idAddSusp" text="{i18n>Add}" type="Accept" icon="sap-icon://add" press="onAddSuspItem"></Button><Button id="idDeleteSusp" text="{i18n>Delete}" type="Reject" icon="sap-icon://delete" press="onDeleteSuspItem"></Button></content></OverflowToolbar></headerToolbar><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="Serial No" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="From Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="To Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="No.of Days" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Input value="{SuspModel>SrNo}" type="Number" width="8rem"/><DatePicker change="onChangeSuspdate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{SuspModel>FromDate}" /><DatePicker change="onChangeSuspdate" editable="true" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{SuspModel>ToDate}" /><Input value="{SuspModel>NoofDays}" editable="false"/></cells></ColumnListItem></items></Table></VBox></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idPESub5"><VBox><f:SimpleForm id="idUnderTakingForm" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><VBox><CheckBox id="idDecCheckbox" select="onSelectCheckBox" text="{i18n>UndertakingText}" wrapping="true" visible="true"/></VBox></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="idPESub4"><Table id="UploadCollection" inset="false" class="sapUiSizeCompact" growing="true" growingThreshold="10" sticky="ColumnHeaders" items="{AttachModel>/DocumentTypes}"><columns><Column demandPopin="true" width="9em"><Text text = "Document Name"/></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text = "Attachments"/></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text = "File Name"/></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text = ""/></Column></columns><items><ColumnListItem><cells><Text wrapping="true" id="idDocType" text="{AttachModel>DocumentType}"/><Button icon="sap-icon://attachment" id="idAttach" press="onPressAttach" enabled="{AttachModel>EnableAttach}"/><Text text="{AttachModel>FileName}"/><Button id="idDelete" icon="sap-icon://delete" press="onDeleteFile" enabled="{AttachModel>EnableDelete}"/></cells></ColumnListItem></items></Table></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection><uxap:ObjectPageSection titleUppercase="false" title="Claim History" visible="{PensionLocalMDL>/DetailsVisible}"><uxap:subSections><uxap:ObjectPageSubSection ><uxap:blocks><VBox ><Panel><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{oHistoryModel>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ReqID}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ClaimRaiseDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Approved Commutation Amount}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>Approved Basic Pay}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ApprovalDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Pending with PF No." wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>TerminalBenefitType}" wrapping="true"/></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>RequestStatus}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>RejectReason}" wrapping="true" /></Column><Column  demandPopin="true" minScreenWidth="Tablet" width="6em"><Text  text = "Sanction Letter" wrapping="true"/></Column></columns><items><ColumnListItem><cells><Text text="{oHistoryModel>RequestId}" wrapping="true"></Text><Text wrapping="true" text="{path: \'oHistoryModel>ClaimRaisedDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{oHistoryModel>CommutationAmount}" wrapping="true"></Text><Text text="{oHistoryModel>PensionBasic}" wrapping="true"></Text><Text wrapping="true" text="{path: \'oHistoryModel>ApprovalDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{oHistoryModel>BmPernr}" wrapping="true"></Text><Text text="{oHistoryModel>PensionType}" wrapping="true"></Text><Text text="{path: \'oHistoryModel>RequestStatus\', formatter: \'zterminalreq.model.formatter.status\'}" wrapping="true" /><Text text="{oHistoryModel>RejectReason}" wrapping="true"></Text><Button id="iddownload" press="onPressDownload" icon="sap-icon://download" visible="{=${oHistoryModel>RequestStatus}===\'A\' ? true : false}" /></cells></ColumnListItem></items></Table></Panel></VBox></uxap:blocks></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection></uxap:sections></uxap:ObjectPageLayout><footer><Bar design="Auto"><contentLeft><Button id="idPrevious" text="{i18n>Previous}" type="Accept" icon="sap-icon://close-command-field" press="onPressPrevious" visible="{PLocalMDL>/PreviousVisible}" class="left"/></contentLeft><contentMiddle /><contentRight><Button id="idNext" text="Next" type="Accept" icon="sap-icon://open-command-field" visible="{PLocalMDL>/NextVisible}" press="onPressNext"/><Button id="idCancel" type="Emphasized" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact" icon="sap-icon://cancel"/><Button id="idSave" type="Emphasized" text="{i18n>Save}" press="onSave" class="sapUiSizeCompact" icon="sap-icon://save"/><Button id="idSubmit" type="Emphasized" text="{i18n>Submit}" press="onSubmit" class="sapUiSizeCompact" icon="sap-icon://upload"/></contentRight></Bar></footer></Page></pages></App></mvc:View>',
    "zterminalreq/view/deceasedPension.view.xml": '<mvc:View controllerName="zterminalreq.controller.deceasedPension" xmlns:mvc="sap.ui.core.mvc" displayBlock="true" xmlns:f="sap.ui.layout.form" xmlns:uxap="sap.uxap" xmlns="sap.m" xmlns:layout="sap.ui.layout" xmlns:core="sap.ui.core" xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="Deceased Employee Pension Application" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button id="idFull" type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button id="idExitFull" type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }" /></headerContent><IconTabBar><items><IconTabFilter text="Application Request" key="Request"><VBox id="idEnterPF"><f:SimpleForm\n                                    id="idPensionTypeform"\n                                    editable="true"\n                                    layout="ResponsiveGridLayout"\n                                    labelSpanXL="5"\n                                    labelSpanL="5"\n                                    labelSpanM="4\n                    "\n                                    labelSpanS="12"\n                                    adjustLabelSpan="false"\n                                    emptySpanXL="0"\n                                    emptySpanL="0"\n                                    emptySpanM="0"\n                                    emptySpanS="0"\n                                    columnsXL="1"\n                                    columnsL="1"\n                                    columnsM="1"\n                                    singleContainerFullSize="false"\n                                ><f:content><Label text="Employee PF No" wrapping="true" /><Input id="idPFNo" type="Number" width="40%" maxLength="8" change="onChangePernr" editable="true" placeholder="Employee PF No ..." showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequested" showValueHelp="true" value="" /></f:content></f:SimpleForm><VBox alignContent="Center" alignItems="Center" justifyContent="Center"><Button id="idApply" text="Submit" press="onPressApply" type="Emphasized" class="sapUiSizeCompact" /></VBox></VBox><VBox id="idApplication"><VBox alignItems="Center"></VBox><HBox><f:SimpleForm\n                                        id="idHeaderform"\n                                        editable="true"\n                                        layout="ResponsiveGridLayout"\n                                        labelSpanXL="5"\n                                        labelSpanL="5"\n                                        labelSpanM="4\n                    "\n                                        labelSpanS="12"\n                                        adjustLabelSpan="false"\n                                        emptySpanXL="0"\n                                        emptySpanL="0"\n                                        emptySpanM="0"\n                                        emptySpanS="0"\n                                        columnsXL="3"\n                                        columnsL="3"\n                                        columnsM="3"\n                                        singleContainerFullSize="false"\n                                        class="formHiddenTitle"\n                                    ><f:content><VBox /></f:content></f:SimpleForm></HBox><layout:HorizontalLayout id="idApplication1"><f:SimpleForm\n                                        id="idDetailsform"\n                                        editable="true"\n                                        layout="ResponsiveGridLayout"\n                                        emptySpanXL="0"\n                                        emptySpanL="0"\n                                        emptySpanM="0"\n                                        emptySpanS="0"\n                                        labelSpanXL="6"\n                                        labelSpanL="6"\n                                        labelSpanM="6"\n                                        labelSpanS="6"\n                                        columnsXL="1"\n                                        columnsL="1"\n                                        columnsM="1"\n                                        class="formHiddenTitle"\n                                    ><f:content><Label text="{i18n>DeceasedName}" wrapping="true" /><Input id="idDecName" value="{DPLocalMDL>/PensionerName}" width="100%" editable="false" /><Label text="Cadre of deceased employee" wrapping="true" /><Input id="idcadre" value="{DPLocalMDL>/PensionerCadre}" width="100%" editable="false" /><Label text="Employee working branch at the time of death" wrapping="true" /><Input id="idPensionAccount" width="100%" value="{DPLocalMDL>/PensionBranch}" editable="false" /><Label required="true" text="Date of Death" /><DatePicker id="iddateofdeath" change="onChangedate" width="100%" dateValue="{DPLocalMDL>/PensionerDateOfDeath}" editable="false" displayFormat="dd-MM-yyyy" /><Label text="Name of the Applicant(Family member)" /><Input required="true" width="100%" id="idAppName" value="{DPLocalMDL>/ApplicantName}" change="onchangename" /><Label text="Applicant\'s relation with employee" /><ComboBox id="idApprel" width="100%" required="true" selectedKey="{DPLocalMDL>/ApplicantRelation}"><core:Item key="Spouse" text="Spouse" /><core:Item key="Son" text="Son" /><core:Item key="Daughter" text="Daughter" /><core:Item key="Mother" text="Mother" /><core:Item key="Father" text="Father" /><core:Item key="Son in law" text="Son in law" /><core:Item key="Daughter in law" text="Daughter in law" /><core:Item key="Brother" text="Brother" /><core:Item key="Sister" text="Sister" /></ComboBox><Label text="Martial Status" /><ComboBox id="idMartialStatus" width="100%" required="true" selectedKey="{DPLocalMDL>/MaritalStatus}"><core:Item key="Single" text="Single" /><core:Item key="Married" text="Married" /><core:Item key="Widow" text="Widow" /><core:Item key="Widower" text="Widower" /></ComboBox><Label text="Address of Applicant - Line 1" /><Input required="true" id="idAppAddr" width="100%" value="{DPLocalMDL>/ApplicantAddress}" change="onChangeInput" /><Label text="Line 2" /><Input id="idAppAddr2" width="100%" value="{DPLocalMDL>/ApplicantAddress2}" change="onChangeInput" /><Label text="District of Applicant" /><Input required="true" width="100%" id="idAppDis" value="{DPLocalMDL>/ApplicantDistrict}" change="onchangename" /><Label text="State of Applicant" /><Input id="idAppState" width="100%" required="true" value="{DPLocalMDL>/ApplicantState}" /><Label text="Pincode of Applicant" /><Input required="true" id="idAppPin" width="100%" value="{DPLocalMDL>/ApplicantPincode}" maxLength="6" change="onChangeInputNumber" /><Label text="Applicant\'s PAN Number" /><Input id="idApppan" width="100%" value="{DPLocalMDL>/ApplicantPanNo}" maxLength="10" /><Label text="Applicant\'s Adhaar Number" /><Input id="idAppadh" width="100%" value="{DPLocalMDL>/ApplicantAdhaarNo}" maxLength="12" change="onChangeInputNumber" /><Label text="Applicant\'s Mobile Number" /><Input required="true" id="idAppMobile" width="100%" value="{DPLocalMDL>/ApplicantMobileNo}" maxLength="12" change="onChangeInputNumber" /><Label text="Applicant\'s Mail ID" /><Input id="idAppAccount" width="100%" value="{DPLocalMDL>/ApplicantMailId}" maxLength="20" /><Label text="Is the applicant an employeed" /><ComboBox id="idAppemployee" width="100%" required="true" change="onchangeemployee" selectedKey="{DPLocalMDL>/ApplicantEmployed}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Is the applicant a bank employee" /><ComboBox id="idAppemployeebank" width="100%" required="true" change="onchangebank" selectedKey="{DPLocalMDL>/ApplicantBankEmployee}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="If yes, PF No. of Applicant" /><Input required="true" id="idPFAccount" width="100%" value="{DPLocalMDL>/ApplicantPfNo}" change="onChangeInputNumber" /><Label text="Identification mark of the applicant" /><Input required="true" id="ididenticationmark" width="100%" value="{DPLocalMDL>/ApplicantIdentificationMark}" /><Label required="true" text="Applicant\'s Date of Birth" /><DatePicker id="idappdob" change="onChangedate" width="100%" dateValue="{DPLocalMDL>/ApplicantDateOfBirth}" editable="true" displayFormat="dd/MM/yyyy" /><Label text="age" /><Input id="idage" change="onChangeInputNumber" width="100%" maxLength="2" value="{DPLocalMDL>/ApplicantAge}" editable="false" /><Label text="Is the applicant minor" /><ComboBox id="idminor" width="100%" required="true" change="onchangechallenged" selectedKey="{DPLocalMDL>/ApplicantMinor}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Is the applicant physically/mentally challenged" /><ComboBox id="idchallenged" change="onchangechallenged" width="100%" required="true" selectedKey="{DPLocalMDL>/ApplicantPhysicalChallenged}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Name of the Guardian" /><Input required="true" width="100%" id="idGuaName" value="{DPLocalMDL>/GuardianName}" change="onchangename" /><Label text="Address of Guardian - Line 1" /><Input required="true" id="idGuAddr" width="100%" value="{DPLocalMDL>/GuardianAddress}" change="onChangeInput" /><Label text="Line 2" /><Input id="idGuaAddr2" width="100%" value="{DPLocalMDL>/GuardianAddress2}" change="onChangeInput" /><Label text="District of Guardian" /><Input required="true" width="100%" id="idGuaDis" value="{DPLocalMDL>/GuardianDistrict}" change="onchangename" /><Label text="State of Guardian" /><Input required="true" id="idGuastate" width="100%" value="{DPLocalMDL>/GuardianState}" change="onchangename" /><Label text="Pincode of Guardian" /><Input required="true" id="idGuaPin" width="100%" value="{DPLocalMDL>/GuardianPincode}" maxLength="6" change="onChangeInputNumber" /><Label text="Guardian reationship with Applicant" /><Input required="true" width="100%" id="idGuarel" value="{DPLocalMDL>/GuardianRelation}" liveChange="onchangename" /><Label text="Account Number from where pension is desired" /><Input required="true" width="100%" id="idpenaccNo" value="{DPLocalMDL>/PensionAccountNo}" maxLength="11" change="onChangeInputNumber" /><Label text="Branch From Where Pension Is Desired" /><Input required="true" width="100%" id="idAppBranchNo" value="{DPLocalMDL>/PensionerBranch}" maxLength="4" valueHelpOnly="true" valueHelpRequest="onValueHelpWithSuggestionsRequestedBranch" showValueHelp="true" /><Label text="Family Pension admissible from any other source" /><ComboBox id="idsource" width="100%" required="true" change="onchangesource" selectedKey="{DPLocalMDL>/PensionOtherSource}"><core:Item key="Yes" text="Yes" /><core:Item key="No" text="No" /></ComboBox><Label text="Source of Pension" /><Input required="true" id="idsourcepension" width="100%" value="{DPLocalMDL>/PensionSource}" /><Label text="Amount of Pension" /><Input required="true" id="idpenamt" width="100%" value="{DPLocalMDL>/PensionAmount}" change="onChangeInputNumber" /></f:content></f:SimpleForm><FlexBox justifyContent="End" alignContent="End" alignItems="End"><Image id="image" width="150px" height="120px" class="rightExreme"><layoutData><layout:GridData indentL="20" indentM="20" indentS="20" span="L7 M2 S4" linebreakL="true" linebreakM="true" linebreakS="true" /></layoutData></Image></FlexBox></layout:HorizontalLayout></VBox><Table id="UploadCollection" inset="false" class="sapUiSizeCompact" growing="true" growingThreshold="10" sticky="ColumnHeaders" items="{AttachModel>/DocumentTypes}" mode="SingleSelectLeft"><headerToolbar><OverflowToolbar><content><ToolbarSpacer /><Button id="idAddAttach" text="{i18n>Add}" type="Accept" icon="sap-icon://add" press="onAddAttach" /><Button id="idDeleteAttach" text="{i18n>Delete}" type="Reject" icon="sap-icon://delete" press="onDeleteAttach" /></content></OverflowToolbar></headerToolbar><columns><Column demandPopin="true" width="9em"><Text text="Document Name" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="Attachments" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="File Name" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="" /></Column></columns><items><ColumnListItem><cells><Text wrapping="true" id="idDocType" text="{AttachModel>DocumentType}" /><Button icon="sap-icon://attachment" id="idAttach" press="onPressAttach" enabled="{AttachModel>EnableAttach}" /><Text text="{AttachModel>FileName}" /><Button id="idDelete" icon="sap-icon://delete" press="onDeleteFile" enabled="{AttachModel>EnableDelete}" /></cells></ColumnListItem></items></Table><VBox id="_IDBox"><CheckBox\n                                    text="I hereby declare that I have read and understood the Bank of Maharashtra (Employees) Pension Regulations 1995 and I hereby apply for Family Pension as per provisions of the said Scheme."\n                                    id="idcheck"\n                                    select="onChangeBox"\n                                    visible="{VisibleModel>/visible}"\n                                /></VBox></IconTabFilter><IconTabFilter text="Request History" key="History"><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{oClaimHistoryModel>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="Request ID" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Pension Type" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Claim Raise Date" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Request Status" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Pending with PF No." wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Rejection Reason" wrapping="true" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="Sanction Letter" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Text text="{oClaimHistoryModel>RequestId}" /><Text text="{oClaimHistoryModel>PensionType}" /><Text text="{ path: \'oClaimHistoryModel>ProcessedDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{path: \'oClaimHistoryModel>RequestStatus\', formatter: \'zterminalreq.model.formatter.status\'}" wrapping="true" /><Text text="{oClaimHistoryModel>NextApprover}" /><Text text="{oClaimHistoryModel>RejectionReason}" /><Button id="iddownload" press="onPressDownload" icon="sap-icon://download" visible="{=${oClaimHistoryModel>RequestStatus}===\'A\' ? true : false}" /></cells></ColumnListItem></items></Table></IconTabFilter></items></IconTabBar><footer><Bar design="Auto"><contentLeft><Button text="{i18n>Previous}" type="Default" press="onPressPrevious" visible="{DPLocalMDL>/PreviousVisible}" /></contentLeft><contentMiddle /><contentRight><Button id="idCancel" type="Emphasized" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact" /><Button id="idSubmit" type="Emphasized" text="{i18n>Submit}" press="onSubmit" class="sapUiSizeCompact" /></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/familyPension.view.xml": '<mvc:View controllerName="zterminalreq.controller.familyPension" xmlns:mvc="sap.ui.core.mvc" displayBlock="true" xmlns:f="sap.ui.layout.form" xmlns:uxap="sap.uxap" xmlns="sap.m" xmlns:layout="sap.ui.layout" xmlns:core="sap.ui.core" xmlns:semantic="sap.f.semantic"><App id="app"><pages><Page id="page" showHeader="true" title="{oGlobalModel>/PageName}" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button id="idFull" type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="Enter Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button id="idExitFull" type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="Exit Full Screen Mode" enabled="{= ${device>/system/phone} ? false : true }" /><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="Close column" visible="{= ${device>/system/phone} ? true : false }" /></headerContent><IconTabBar select="onChangeSection"><items><IconTabFilter text="Application Request" key="Request" ><VBox id="idEnterPF"><f:SimpleForm\n                                    id="idPensionTypeform"\n                                    editable="true"\n                                    layout="ResponsiveGridLayout"\n                                    labelSpanXL="5"\n                                    labelSpanL="5"\n                                    labelSpanM="4"\n                                    labelSpanS="12"\n                                    adjustLabelSpan="false"\n                                    emptySpanXL="0"\n                                    emptySpanL="0"\n                                    emptySpanM="0"\n                                    emptySpanS="0"\n                                    columnsXL="1"\n                                    columnsL="1"\n                                    columnsM="1"\n                                    singleContainerFullSize="false"\n                                ><f:content><Label text="Employee PF No" wrapping="true" /><Input id="idPFNo" type="Number" width="40%" maxLength="8" liveChange="onChangePernr" editable="true" placeholder="Employee PF No ..." showSuggestion="false" valueHelpRequest="onValueHelpWithSuggestionsRequested" showValueHelp="true" value="" /></f:content></f:SimpleForm><VBox alignContent="Center" alignItems="Center" justifyContent="Center"><Button id="idApply" text="Submit" press="onPressApply" type="Emphasized" class="sapUiSizeCompact" /></VBox></VBox><layout:HorizontalLayout id="idApplication"><f:SimpleForm\n                                    id="idDetailsform"\n                                    editable="true"\n                                    layout="ResponsiveGridLayout"\n                                    emptySpanXL="0"\n                                    emptySpanL="0"\n                                    emptySpanM="0"\n                                    emptySpanS="0"\n                                    labelSpanXL="6"\n                                    labelSpanL="6"\n                                    labelSpanM="6"\n                                    labelSpanS="6"\n                                    columnsXL="1"\n                                    columnsL="1"\n                                    columnsM="1"\n                                    class="formHiddenTitle sapUiSizeCompact"\n                                ><f:content><Label required="true" text="PF No." wrapping="true" class="zwidth" /><Input id="idPernr" required="true" class="zwdith" value="{FPLocalMDL>/Pernr}" type="Text" change="onChangePfno" editable="true" maxLength="8" /><Label text="{i18n>DeceasedName}" wrapping="true" class="zwidth" /><Input value="{FPLocalMDL>/PensionerName}" class="zwidth" editable="false" /><Label text="{i18n>PensionBranch}" wrapping="true" class="zwidth" /><Input value="{FPLocalMDL>/PensionerBranch}" class="zwidth" editable="false" /><Label text="{i18n>AccountNo}" wrapping="true" class="zwidth" /><Input id="idPensionAccount" value="{FPLocalMDL>/PensionerAccountNo}" editable="false" class="zwidth" /><Label required="true" text="Date of Retirement" class="zwidth" /><DatePicker\n                                            change="onChangedate"\n                                            class="zwidth"\n                                            editable="false"\n                                            id="idRetirementDate"\n                                            displayFormat="dd/MM/yyyy"\n                                            valueFormat="dd.MM.yyyy"\n                                            dateValue="{path: \'FPLocalMDL>/RetirementDate\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'yyyy/MM/dd\', strictParsing: true , UTC: true}}"\n                                        /><Label required="true" text="Date of Death" class="zwidth" /><DatePicker\n                                            change="onChangedate"\n                                            class="zwidth"\n                                            id="idDeathDate"\n                                            editable="true"\n                                            dateValue="{path: \'FPLocalMDL>/PensionerDateOfDeath\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'dd/MM/yyyy\', strictParsing: true , UTC: true}}"\n                                        /><Label text="Name of the Applicant" class="zwidth" /><Input required="true" class="zwidth" id="idAppName" value="{FPLocalMDL>/ApplicantName}" liveChange="onChangeInput" /><Label text="Full Address of Applicant" class="zwidth" /><TextArea required="true" id="idAppAddr" class="zwidth" value="{FPLocalMDL>/ApplicantAddress}" liveChange="onChangeInput" /><Label text="City of Applicant" class="zwidth" /><Input required="true" id="idAppCity" class="zwidth" value="{FPLocalMDL>/ApplicantCity}" liveChange="onChangeInput" /><Label text="Pincode of Applicant" class="zwidth" /><Input required="true" id="idAppPin" class="zwidth" value="{FPLocalMDL>/ApplicantPincode}" maxLength="6" liveChange="onChangeInputNumber" /><Label text="Relationship with the Pensioner" class="zwidth" /><ComboBox id="idApprel" class="zwidth" required="true" selectedKey="{FPLocalMDL>/ApplicantRelation}"><core:Item key="Spouse" text="Spouse" /><core:Item key="Son" text="Son" /><core:Item key="Daughter" text="Daughter" /><core:Item key="Mother" text="Mother" /><core:Item key="Father" text="Father" /><core:Item key="Son in law" text="Son in law" /><core:Item key="Daughter in law" text="Daughter in law" /><core:Item key="Brother" text="Brother" /><core:Item key="Sister" text="Sister" /></ComboBox><Label text="Date of Birth(Applicant)" class="zwidth" /><DatePicker\n                                            class="zwidth"\n                                            change="onChangedate"\n                                            required="true"\n                                            editable="true"\n                                            id="idAppDob"\n                                            displayFormat="dd/MM/yyyy"\n                                            valueFormat="dd.MM.yyyy"\n                                            dateValue="{path: \'FPLocalMDL>/ApplicantDateOfBirth\', type: \'sap.ui.model.type.Date\', formatOptions: {pattern: \'yyyy/MM/dd\', strictParsing: true , UTC: true}}"\n                                        /><Label text="Mobile Number of applicant" class="zwidth" /><Input required="true" id="idAppMobile" class="zwidth" value="{FPLocalMDL>/ApplicantMobileNo}" maxLength="10" liveChange="onChangeInputNumber" /><Label text="PAN number of applicant" class="zwidth" /><Input id="idAppKYC" value="{FPLocalMDL>/ApplicantPanNo}" class="zwidth" maxLength="10" liveChange="onChangeKYC" /><Label text="Aadhar number of applicant" class="zwidth" /><Input id="idAppKYC1" value="{FPLocalMDL>/ApplicantAdhaarNo}" class="zwidth" maxLength="12" liveChange="onChangeKYC" /><Label text="Email Id of applicant" class="zwidth" /><Input id="idAppEmail" value="{FPLocalMDL>/ApplicantEmail}" class="zwidth" liveChange="onChangeEmail" /><Label text="Family Pension Account Number" class="zwidth" /><Input required="true" id="idAppAccount" class="zwidth" value="{FPLocalMDL>/ApplicantAccountNo}" maxLength="11" liveChange="onChangeInputNumber" /><Label text="Family Pension Branch No" class="zwidth" /><Input required="true" id="idAppBranchNo" class="zwidth" value="{FPLocalMDL>/ApplicantBranchNo}" maxLength="4" valueHelpOnly="true" liveChange="onChangeInputNumber" valueHelpRequest="onValueHelpWithSuggestionsRequestedBranch" showValueHelp="true" /><Label text="Family Pension Branch Name" class="zwidth" /><Input required="true" id="idAppBranchName" class="zwidth" value="{FPLocalMDL>/ApplicantBranchName}" liveChange="onChangeInput" /></f:content></f:SimpleForm><FlexBox justifyContent="End" alignContent="End" alignItems="End"><Image id="image" width="150px" height="120px" class="rightExreme"><layoutData><layout:GridData indentL="20" indentM="20" indentS="20" span="L1 M1 S1" linebreakL="true" linebreakM="true" linebreakS="true" /></layoutData></Image></FlexBox></layout:HorizontalLayout><Table id="UploadCollection" inset="false" class="sapUiSizeCompact" growing="true" growingThreshold="10" sticky="ColumnHeaders" items="{AttachModel>/DocumentTypes}" mode="SingleSelectLeft"><headerToolbar><OverflowToolbar><content><ToolbarSpacer /><Button id="idAddAttach" text="{i18n>Add}" type="Accept" icon="sap-icon://add" press="onAddAttach" /><Button id="idDeleteAttach" text="{i18n>Delete}" type="Reject" icon="sap-icon://delete" press="onDeleteAttach" /></content></OverflowToolbar></headerToolbar><columns><Column demandPopin="true" width="9em"><Text text="Document Name" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="Attachments" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="File Name" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="" /></Column></columns><items><ColumnListItem><cells><Text id="idDocType" text="{AttachModel>DocumentType}" wrapping="true" /><Button icon="sap-icon://attachment" id="idAttach" press="onPressAttach" enabled="{AttachModel>EnableAttach}" /><Text text="{AttachModel>FileName}" /><Button id="idDelete" icon="sap-icon://delete" press="onDeleteFile" enabled="{AttachModel>EnableDelete}" /></cells></ColumnListItem></items></Table><CheckBox id="idCheckbox" text="{i18n>FPdeclaration}" wrapping="true" visible="true" /></IconTabFilter><IconTabFilter id="idHistory" text="Request History" key="History"><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{oClaimHistoryModel>/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ReqID}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ClaimRaiseDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Approved Pension Basic" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>ApprovalDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>TerminalBenefitType}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>RequestStatus}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="Pending with PF No" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>RejectReason}" wrapping="true" /></Column><Column demandPopin="true" minScreenWidth="Tablet" width="6em"><Text text="Sanction Letter" wrapping="true" /></Column></columns><items><ColumnListItem><cells><Text text="{oClaimHistoryModel>RequestId}" /><Text text="{ path: \'oClaimHistoryModel>ProcessedDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="{path: \'oClaimHistoryModel>NetNormalPension\', formatter: \'zterminalreq.model.formatter.zeroFormat\'}" /><Text text="{path: \'oClaimHistoryModel>LastApprovedDate\', formatter: \'zterminalreq.model.formatter.dateFormat\'}" /><Text text="Family Pension" /><Text text="{path: \'oClaimHistoryModel>RequestStatus\', formatter: \'zterminalreq.model.formatter.status\'}" /><Text text="{oClaimHistoryModel>NextApprover}" /><Text text="{oClaimHistoryModel>RejectReason}" /><Button id="iddownload" press="onPressDownload" icon="sap-icon://download" visible="{=${oClaimHistoryModel>RequestStatus}===\'A\' ? true : false}" /></cells></ColumnListItem></items></Table></IconTabFilter></items></IconTabBar><footer><Bar design="Auto"><contentLeft><Button text="{i18n>Previous}" type="Default" press="onPressPrevious" visible="{FPLocalMDL>/PreviousVisible}" /></contentLeft><contentMiddle /><contentRight><Button id="idCancel" type="Emphasized" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact" /><Button id="idSave" type="Emphasized" text="{i18n>Save}" press="onSave" class="sapUiSizeCompact" /><Button id="idSubmit" type="Emphasized" text="{i18n>Submit}" press="onSubmit" class="sapUiSizeCompact" /></contentRight></Bar></footer></Page></pages></App></mvc:View>\n',
    "zterminalreq/view/invalidPension.view.xml": '<mvc:View controllerName="zterminalreq.controller.invalidPension"\n  xmlns:mvc="sap.ui.core.mvc" displayBlock="true"\n  xmlns:f="sap.ui.layout.form"\n  xmlns:uxap="sap.uxap"\n  xmlns="sap.m"\n  xmlns:layout="sap.ui.layout"\n  xmlns:core="sap.ui.core"\n  xmlns:semantic="sap.f.semantic"><App id="appInvPen"><pages><Page id="pgInvPension" visible="true" showHeader="true" title="" class="sapUiSizeCompact marginBoxContent sapUiNoContentPadding"><headerContent><Button type="Accept" icon="sap-icon://full-screen" press="handleFullScreen" tooltip="{i18n>tEnFmode}" visible="true" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Accept" icon="sap-icon://exit-full-screen" press="handleExitFullScreen" tooltip="{i18n>tEnFmode}" visible="true" enabled="{= ${device>/system/phone} ? false : true }"/><Button type="Transparent" icon="sap-icon://decline" press="handleClose" tooltip="{i18n>tCCol}" visible="{= ${device>/system/phone} ? true : false }"/></headerContent><uxap:ObjectPageLayout useIconTabBar="true" id="oplInvPen" class="sapUiSizeCompact" showTitleInHeaderContent="true" alwaysShowContentHeader="false" preserveHeaderStateOnScroll="false" headerContentPinnable="true" isChildPage="true" enableLazyLoading="false"><uxap:headerTitle><uxap:ObjectPageDynamicHeaderTitle id="opdInvheader"><uxap:actions><Button id="btnOthersSwitchUserBtn" text="Switch User" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSwitchUser"></Button><Button id="btnSelfSwitchUserBtn" text="Self" type=\'Transparent\' class="sapUiSizeCompact" press="onPressSelfUser"></Button></uxap:actions><uxap:expandedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><Title text="{i18n>tName}{/Name}"/></FlexBox></uxap:expandedHeading><uxap:snappedHeading><FlexBox wrap="Wrap" fitContainer="true" alignItems="Center"><FlexBox wrap="NoWrap" fitContainer="true" alignItems="Center" class="sapUiTinyMarginEnd"><Title text="{i18n>tName}{/Name}" class="color"/></FlexBox></FlexBox></uxap:snappedHeading><uxap:expandedContent><Title text="{i18n>tPFNo}{/Pernr}" wrapping="true"/></uxap:expandedContent><uxap:snappedContent><Title text="{i18n>tPFNo}{/Pernr}" wrapping="true"/></uxap:snappedContent><uxap:actions></uxap:actions></uxap:ObjectPageDynamicHeaderTitle></uxap:headerTitle><uxap:headerContent><HBox justifyContent="SpaceBetween"><FlexBox justifyContent="SpaceBetween"><VBox><HBox><Text text="{i18n>tCadre}{/Cadre}" /></HBox><HBox><Text text="{i18n>tDob}" /><Text id="dpdob" text="{path:\'/Dob\'}" /></HBox></VBox></FlexBox><FlexBox justifyContent="End" alignItems="End"><VBox><HBox><Text text="{i18n>tZone}{/Zone}" /></HBox><HBox ><Text text="{i18n>tBranch}{/Branch}" /></HBox></VBox></FlexBox></HBox></uxap:headerContent><uxap:sections><uxap:ObjectPageSection id="opsSecton1" title="{i18n>CreateRequest}" showTitle="true"><uxap:subSections><uxap:ObjectPageSubSection id="obsSubSec1"><VBox><VBox alignItems="Center"><Text text="{i18n>ApplicationText}" textAlign="Center" class="bold" wrapping="true"/><Text text="{i18n>ApplicationText2}" textAlign="Center" class="bold" wrapping="true"/></VBox ><HBox><f:SimpleForm id="sfHeaderForm1" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4" labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="3" columnsL="3" columnsM="3" singleContainerFullSize="false" class="formHiddenTitle"><f:content><VBox ><Text text="{i18n>tlettAdd1}"/><Text text="{i18n>tlettAdd2}"/><Text text="{i18n>tlettAdd3}"/><Text text="{i18n>tlettAdd4}"/><Text text="{i18n>tlettAdd5}"/></VBox></f:content></f:SimpleForm><f:SimpleForm id="sfHeaderform2" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="3" columnsL="3" columnsM="3" singleContainerFullSize="false" class="formHiddenTitle"><f:content><VBox ><Text text="{i18n>tlettAdd6}"/><Text text="{i18n>tlettAdd7}"/><Text text="{i18n>tlettAdd8}"/><Text text="{i18n>tlettAdd9}"/></VBox></f:content></f:SimpleForm></HBox><Text text="{i18n>Salutation}" /><Text text="{i18n>tDecl1}"/><f:SimpleForm id="sfDetailsform1" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="false" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><Label text="{i18n>FullName}" wrapping="true" /><Input id="iFmnam" value="{/Name}" editable="false"/><Label text="{i18n>Designation}" wrapping="true" /><Input id="iAppDs" value="{/Pension/ApplicantDesgn}" editable="false"/><Label text="{i18n>Department}" wrapping="true"/><Input id="iAppDt" value="{/Pension/ApplicantDept}" editable="false"/><Label text="{i18n>tDobServ}" wrapping="true" /><DatePicker id="dpApDt" displayFormat="dd/MM/yyyy" editable="false" valueFormat="dd.MM.yyyy" dateValue="{/Pension/ApplicantDateOfBirth}" /><Label text="{i18n>tDoR}" wrapping="true" /><DatePicker id="dpReti" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{/Pension/RetirementDate}" editable="false" change="fnlivehange"/><Label text="{i18n>tCoP}" wrapping="true" required="true"/><Input id="iApCop" maxLength="20" value="{/Pension/ClassPension}" change="fnlivehange" editable="true"/><Label text="{i18n>FractionOfPension}" wrapping="true" required="true"/><HBox><Input id="iFrac1" width="20%" class="fraction" maxLength="3" value="{/Pension/FractionPension}" editable="true" change="fnlivehange"/><Text text="/" class="fraction1"/><Input id="iFrac2" maxLength="3" width="20%" value="{/Pension/FractionPension2}" editable="true" change="fnlivehange"/></HBox><Label text="{i18n>tPref}" wrapping="true" required="true"/><Input id="iPrefe" maxLength="15" value="{/Pension/Preference}" editable="true" change="fnlivehange"/><Label text="{i18n>tNmBranch}" required="true" wrapping="true"/><Input id="iPensn" maxLength="15" value="{/Pension/ApplicantBranchName}" change="fnlivehange" editable="true"/></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="obsSubSec2" title=""><VBox><VBox alignItems="Center"><Text text="{i18n>tFormComp}" textAlign="Center" class="bold" wrapping="true"/></VBox ><f:SimpleForm id="sfSubSect2Form" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="true" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><VBox ><Text text="{i18n>tNmOfBankName}"/><Text text="{i18n>tDeclPens}"/><Text text="{i18n>tDeclAppl}"/></VBox><Label text="{i18n>FullName}" wrapping="true"/><Input id="ifulln" value="{/Name}" editable="false"/><Label text="{i18n>tDobServ}" wrapping="true"/><DatePicker id="dpSvDt" editable="false" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{/Pension/ApplicantDateOfBirth}" /></f:content></f:SimpleForm><VBox><Label text="{i18n>tPartCular}" width="100%"/></VBox><f:SimpleForm id="sfSubSect2Formb" editable="true" layout="ResponsiveGridLayout" labelSpanXL="5" labelSpanL="5" labelSpanM="4\n                    " labelSpanS="12" adjustLabelSpan="true" emptySpanXL="0" emptySpanL="0" emptySpanM="0" emptySpanS="0" columnsXL="1" columnsL="1" columnsM="1" singleContainerFullSize="false" class="formHiddenTitle"><f:content><Label text="{i18n>tPartCular1}" required="true" wrapping="true"/><DatePicker id="dpP1Dt" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{/Pension/FatherDOB}" change="fnGetAge"/><Input id="iPert1" change="fnlivehange" maxLength="3" value="{/Pension/FatherAge}" editable="true"/><Label text="{i18n>tPartCular2}" required="true" /><Input id="iPert2" change="fnlivehange" value="{/Pension/FatherDeath}" editable="true"/><Label text="{i18n>tPartCular3}" required="true" visible="true"/><DatePicker id="dpP3Dt" displayFormat="dd/MM/yyyy" valueFormat="dd.MM.yyyy" dateValue="{/Pension/MotherDOB}" change="fnGetAge"/><Input id="iPert3" change="fnlivehange" value="{/Pension/MotherAge}" maxLength="3" editable="true"/><Label text="{i18n>tPartCular4}" required="true" wrapping="true"/><Input id="iPert4" change="fnlivehange" value="{/Pension/MotherDeath}" editable="true"/><Label text="{i18n>tGrant1}"/><Input id="iGran1" value="{/Pension/Zzgrant}" maxLength="30" editable="true"/><Label text="{i18n>tGrant2}" wrapping="true" /><Input id="iGran2" value="{/Pension/MedicalLeave}" maxLength="30" editable="true" visible="{PensionLocalMDL>/IsMinor}"/><Label text="{i18n>tGrant3}" wrapping="true" /><Input id="iGran3" value="{/Pension/FixedText2}" editable="true" maxLength="30" visible="{PensionLocalMDL>/IsMinor}"/><Label text="{i18n>tGrant4}" wrapping="true" /><Input id="iGran4" value="{/Pension/Hospital}" editable="true" maxLength="15" visible="{PensionLocalMDL>/IsMinor}"/><Label text="{i18n>tGrant5}" wrapping="true" /><Input id="iGran5" value="{/Pension/SurgOper}" maxLength="15" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" editable="true"/><Label text="{i18n>tGrant6}" wrapping="true" /><Input id="iGran6" value="{/Pension/Low}" maxLength="15" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" editable="true"/><Label text="{i18n>tGrant7}" wrapping="true" /><Input id="iGran7" value="{/Pension/Bp}" maxLength="15" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" editable="true"/><Label text="{i18n>tGrant8}" wrapping="true" /><Input id="iGran8" value="{/Pension/HeartDesease}" maxLength="15" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" editable="true"/><Label text="{i18n>tGrant9}" wrapping="true" /><Input id="iGran9" value="{/Pension/Diab}" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" maxLength="15" editable="true"/><Label text="{i18n>tGrant10}" wrapping="true" /><Input id="iGra10" value="{/Pension/AnyDesease}" visible="{PensionLocalMDL>/IfNomineeBankEmployee}" maxLength="15" editable="true"/></f:content></f:SimpleForm></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="obsSubSec3" title=""><VBox><VBox alignItems="Center"><Text text="{i18n>tDecApplicant}" class="bold" wrapping="true"/><Text text="{i18n>tBankMediOfficer}" class="bold" wrapping="true"/><Text text="{i18n>tDecBelief}" textAlign="Begin" class="sapUiLargeMarginTop" wrapping="true"/><Text text="{i18n>tAware}" textAlign="Center" class="" wrapping="true"/></VBox ><VBox alignItems="End"><Text text="{i18n>tASign}" textAlign="Right" class="sapUiLargeMarginBegin sapUiLargeMarginTop bold RightAlign" wrapping="true"/><Text text="{i18n>tSignMediOff}" textAlign="Right" class="sapUiLargeMarginBegin sapUiLargeMarginTop bold RightAlign" wrapping="true"/></VBox><VBox alignItems="Start"><Text text="{i18n>tPlace}" textAlign="Right" class="sapUiLargeMarginBegin sapUiLargeMarginTop bold RightAlign" wrapping="true"/><Input id="iPlace" value="{/Pension/Place}" maxLength="15"/><Text text="{i18n>tAddress}" textAlign="Right" class="sapUiLargeMarginBegin sapUiLargeMarginTop bold RightAlign" wrapping="true"/><TextArea id="iAddress" value="{/Pension/Address}" maxLength="120"/></VBox></VBox></uxap:ObjectPageSubSection><uxap:ObjectPageSubSection id="obsSubSec4"><UploadCollection id="UploadCollection" items="{path:\'/\'}" maximumFilenameLength="55" maximumFileSize="10" multiple="false" sameFilenameAllowed="true" instantUpload="false" fileType="pdf,jpg,docx" noDataDescription="{i18n>tattachDesc}" change="onAttachmentPress" fileDeleted="onFileDeletedF" filenameLengthExceed="onFilenameLengthExceedF" fileSizeExceed="onFileSizeExceedF" typeMissmatch="onTypeMissmatchF" uploadComplete="onUploadCompleteF" beforeUploadStarts="onBeforeUploadStartsF" uploadEnabled="true"><UploadCollectionItem id="uciIRsdntStatAttachItem" fileName="{FileName}" mimeType="{MimeType}" enableEdit="false" documentId="{RequestId}" url="{Uri}"></UploadCollectionItem></UploadCollection></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection><uxap:ObjectPageSection id="opsSecton2" titleUppercase="false" title="{i18n>ttitpage2}"><uxap:subSections><uxap:ObjectPageSubSection ><uxap:blocks><VBox ><Panel><Label text="{i18n>ttitpage2}" design="Bold"/><Table id="idClaimHistoryTable" inset="false" class="sapUiSizeCompact" items="{/}"><columns><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tReqId}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tClaimDt}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tEliAmount}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>AprovalDate}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tTerBen}" wrapping="true" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tStatus}" wrapping="true"/></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tCBS}" /></Column><Column minScreenWidth="Phone" demandPopin="true"><Text text="{i18n>tReject}" /></Column></columns><items><ColumnListItem><cells><Text text="{RequestId}"></Text><Text text="{path: \'ProcessedDate\',type: \'sap.ui.model.type.Date\',formatOptions: {source: {pattern: \'yyyy-MM-ddTHH:mm:ss\'},pattern: \'dd/MM/yyyy\'}}" /><Text text="{Amount}"></Text><Text text="{path: \'AppDate\',type: \'sap.ui.model.type.Date\',formatOptions: {source: {pattern: \'yyyy-MM-ddTHH:mm:ss\'},pattern: \'dd/MM/yyyy\'}}"></Text><Text text="{Type}"></Text><Text text="{ReqStatus}" /><Text text="{CBSStatus}"></Text><Text text="{Reason}"></Text></cells></ColumnListItem></items></Table></Panel></VBox></uxap:blocks></uxap:ObjectPageSubSection></uxap:subSections></uxap:ObjectPageSection></uxap:sections></uxap:ObjectPageLayout><footer><Bar design="Auto"><contentLeft><Button id="btnPrev" text="{i18n>Previous}" type="Default" press="onPressPrevious" visible="true"/><Label id="lReqId" text="{/Pension/RequestId}"/><Label id="ldob" visible="false" text="{/Dob}"/></contentLeft><contentMiddle /><contentRight><Button id="btnNext" text="Next" type="Default" visible="true" press="onPressNext"/><Button id="btnCancel" type="Emphasized" text="{i18n>Cancel}" press="onPressCancel" class="sapUiSizeCompact" visible="false" /><Button id="btnSave" type="Emphasized" text="{i18n>Save}" press="onSave" class="sapUiSizeCompact" visible="false"/><Button id="btnSubmit" type="Emphasized" text="{i18n>Submit}" press="onSubmit" class="sapUiSizeCompact" visible="false"/><Button id="btnPreview" type="Emphasized" text="{i18n>Preview}" press="onPressPreview" class="sapUiSizeCompact" visible="false"/></contentRight></Bar></footer></Page></pages></App></mvc:View>'
});
//# sourceMappingURL=Component-preload.js.map
