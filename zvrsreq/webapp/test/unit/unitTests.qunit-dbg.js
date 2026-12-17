/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"ztb_resignreq/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
