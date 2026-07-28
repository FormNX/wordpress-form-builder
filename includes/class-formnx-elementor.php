<?php
/**
 * Elementor integration loader. The widget class file is only required inside
 * the `elementor/widgets/register` callback, so nothing Elementor-related is
 * even parsed unless Elementor is active.
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Elementor {

	/**
	 * @param \Elementor\Widgets_Manager $widgets_manager Elementor widgets manager.
	 */
	public static function register_widget( $widgets_manager ) {
		require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-elementor-widget.php';
		$widgets_manager->register( new Formnx_Elementor_Widget() );
	}
}
