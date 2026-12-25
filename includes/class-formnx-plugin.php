<?php
/**
 * Main plugin class — wires all hooks.
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Plugin {

	/** @var Formnx_Plugin|null */
	private static $instance = null;

	public static function instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	private function __construct() {
		add_action( 'init', array( 'Formnx_Block', 'register' ) );
		add_action( 'init', array( 'Formnx_Shortcode', 'register' ) );
		add_action( 'wp_enqueue_scripts', array( 'Formnx_Assets', 'register_scripts' ) );
		// Elementor only: these hooks simply never fire when Elementor is not active.
		add_action( 'elementor/widgets/register', array( 'Formnx_Elementor', 'register_widget' ) );
		add_action( 'elementor/preview/enqueue_scripts', array( 'Formnx_Elementor', 'enqueue_preview_scripts' ) );
	}
}
