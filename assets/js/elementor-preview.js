/**
 * Auto height for FormNX forms inside Elementor's editor.
 *
 * formnx-widget.js sizes the forms it finds when the page loads. Elementor draws
 * widgets later, and again after every change in the panel, so each new form has
 * to be connected here. Not loaded on the published page.
 */
( function ( $ ) {
	'use strict';

	function resizeForm( $scope ) {
		// A fixed-height form carries fnxDynamicHeight=0 and keeps its height.
		var frame = $scope[ 0 ].querySelector( 'iframe[id^="formnx-"][src*="fnxDynamicHeight=1"]' );
		if ( frame && window.iframeResize ) {
			// Same options as formnx-widget.js.
			window.iframeResize( { log: false, checkOrigin: false, license: 'GPLv3' }, frame );
		}
	}

	$( window ).on( 'elementor/frontend/init', function () {
		window.elementorFrontend.hooks.addAction( 'frontend/element_ready/formnx.default', resizeForm );
	} );
} )( jQuery );
