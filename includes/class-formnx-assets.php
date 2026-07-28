<?php
/**
 * Registers the bundled front-end scripts/styles.
 *
 * All three JS files are copies synced from the FormNX application repo
 * (see assets/js/*.js headers) so the plugin never loads executable code
 * from an external server (WP.org guideline 8).
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Assets {

	/**
	 * Register (not enqueue) all handles. The renderer enqueues only what a
	 * page actually uses, so pages without a FormNX embed load no JS at all.
	 */
	public static function register_scripts() {
		wp_register_script(
			'formnx-iframe-resizer',
			FORMNX_PLUGIN_URL . 'assets/js/iframe-resizer.parent.js',
			array(),
			FORMNX_VERSION,
			true
		);
		wp_register_script(
			'formnx-widget',
			FORMNX_PLUGIN_URL . 'assets/js/formnx-widget.js',
			array( 'formnx-iframe-resizer' ),
			FORMNX_VERSION,
			true
		);
		wp_register_script(
			'formnx-popup',
			FORMNX_PLUGIN_URL . 'assets/js/formnx-popup.js',
			array(),
			FORMNX_VERSION,
			true
		);
		wp_register_style(
			'formnx-embed',
			FORMNX_PLUGIN_URL . 'assets/css/formnx.css',
			array(),
			FORMNX_VERSION
		);
	}
}
