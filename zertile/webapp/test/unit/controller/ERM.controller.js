/*global QUnit*/

sap.ui.define([
	"zertile/controller/ERM.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ERM Controller");

	QUnit.test("I should test the ERM controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
