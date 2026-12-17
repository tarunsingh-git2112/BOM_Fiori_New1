/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zpeness/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
