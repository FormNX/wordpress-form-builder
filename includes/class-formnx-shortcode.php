<?php
/**
 * [formnx] shortcode — the universal fallback for the Classic Editor and any
 * page builder with a shortcode/text element (Divi, WPBakery, Beaver Builder…).
 *
 * Usage:
 *   [formnx url="https://fill.formnx.com/f/contact-abc123"]
 *   [formnx url="..." height="900"]
 *   [formnx url="..." transparent="true" hide_title="true"]
 *   [formnx url="..." type="popup" text="Contact us" trigger="button,exit"]
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Shortcode {

	public static function register() {
		add_shortcode( 'formnx', array( __CLASS__, 'render' ) );
	}

	/**
	 * @param array|string $atts Shortcode attributes.
	 * @return string HTML.
	 */
	public static function render( $atts ) {
		$atts = shortcode_atts(
			array(
				'url'         => '',
				'type'        => 'inline',
				// "auto" (default) or a pixel number, e.g. height="900".
				'height'      => 'auto',
				'transparent' => 'false',
				'hide_title'  => 'false',
				'text'        => __( 'Open form', 'formnx-form-builder-embed' ),
				'trigger'     => 'button',
				'delay'       => 4,
				'scroll'      => 60,
				'fullscreen'  => 'false',
				'close'       => 'true',
			),
			$atts,
			'formnx'
		);

		$is_fixed = is_numeric( $atts['height'] );

		return Formnx_Renderer::render(
			array(
				'url'         => $atts['url'],
				'type'        => 'popup' === strtolower( $atts['type'] ) ? 'popup' : 'inline',
				'height_mode' => $is_fixed ? 'fixed' : 'auto',
				'height'      => $is_fixed ? (int) $atts['height'] : 700,
				'transparent' => $atts['transparent'],
				'hide_title'  => $atts['hide_title'],
				'button_text' => $atts['text'],
				'trigger'     => $atts['trigger'],
				'delay'       => $atts['delay'],
				'scroll'      => $atts['scroll'],
				'fullscreen'  => $atts['fullscreen'],
				'close'       => $atts['close'],
			)
		);
	}
}
