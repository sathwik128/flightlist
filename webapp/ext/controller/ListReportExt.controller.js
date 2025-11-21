sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        onNavToFlightDetails: function(oEvent) {
            // if (sap.ushell && sap.ushell.Container && sap.ushell.Container.getService){
            //     var oCrossAppNav = sap.ushell.Container.getService("CrossApplicationNavigation");
            //     oCrossAppNav.toExternal({
            //         target: {
            //             semanticObject: "ZIBNAVIGATION2",
            //             action: "display"
            //         }
            //     })
            // }

            // Intent-based navigation
            var oCrossAppNav = sap.ushell.Container.getService("CrossApplicationNavigation");
            oCrossAppNav.toExternal({
                target: {
                    semanticObject: "ZIBNAVIGATION2",
                    action: "display"
                }
            });
        }
    };
});



