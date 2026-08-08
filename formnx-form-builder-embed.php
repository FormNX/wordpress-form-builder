<?php
/**
 * Plugin Name:       FormNX – Embed Forms, Surveys & Quizzes
 * Plugin URI:        https://formnx.com/wordpress-form-builder
 * Description:       Embed your FormNX forms, surveys and quizzes in WordPress with a Gutenberg block, shortcode or Elementor widget — inline with auto-height, or as a popup.
 * Version:           1.0.0
 * Requires at least: 6.2
 * Requires PHP:      7.4
 * Author:            FormNX
 * Author URI:        https://formnx.com
 * License:           GPLv3
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       formnx-form-builder-embed
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

define( 'FORMNX_VERSION', '1.0.0' );
define( 'FORMNX_PLUGIN_FILE', __FILE__ );
define( 'FORMNX_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'FORMNX_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/*
 * Service URLs. Both can be overridden in wp-config.php for local development,
 * e.g. define( 'FORMNX_FORM_URL', 'http://formnx.test' );
 */
if ( ! defined( 'FORMNX_FORM_URL' ) ) {
	define( 'FORMNX_FORM_URL', 'https://fill.formnx.com' ); // Host that serves the public forms.
}
if ( ! defined( 'FORMNX_SITE_URL' ) ) {
	define( 'FORMNX_SITE_URL', 'https://formnx.com' ); // Marketing site / docs links.
}

require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-renderer.php';
require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-assets.php';
require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-block.php';
require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-shortcode.php';
require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-elementor.php';
require_once FORMNX_PLUGIN_DIR . 'includes/class-formnx-plugin.php';

Formnx_Plugin::instance();
