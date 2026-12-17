/*global QUnit*/

sap.ui.define([
	"zmtrdeputationin/controller/Deputation.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Deputation Controller");

	QUnit.test("I should test the Deputation controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
