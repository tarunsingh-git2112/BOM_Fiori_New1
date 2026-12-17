/*global QUnit*/

sap.ui.define([
	"zpromotionapproval/controller/PromotionRequests.controller"
], function (Controller) {
	"use strict";

	QUnit.module("PromotionRequests Controller");

	QUnit.test("I should test the PromotionRequests controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
