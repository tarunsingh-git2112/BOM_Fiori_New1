/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ztradashmss/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
