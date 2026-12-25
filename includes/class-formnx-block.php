<?php
/**
 * Gutenberg block registration. Dynamic block: save() is null and every
 * render goes through Formnx_Renderer, so embed-markup changes ship via a
 * plugin update instead of block deprecations.
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Block {

	public static function register() {
		$block_dir = FORMNX_PLUGIN_DIR . 'build/block';
		if ( ! file_exists( $block_dir . '/block.json' ) ) {
			return; // Block assets not built yet.
		}
		$block = register_block_type(
			$block_dir,
			array(
				'render_callback' => array( __CLASS__, 'render' ),
			)
		);

		// Expose service config to the editor so a FORMNX_FORM_URL override in
		// wp-config.php is respected by the URL validation / placeholder there,
		// and the popup button preview matches the front end.
		if ( $block && ! empty( $block->editor_script_handles ) ) {
			wp_localize_script(
				$block->editor_script_handles[0],
				'formnxBlock',
				array(
					'formUrl'      => untrailingslashit( FORMNX_FORM_URL ),
					'allowedHosts' => Formnx_Renderer::allowed_hosts(),
					'buttonClass'  => Formnx_Renderer::button_class(),
				)
			);
		}
	}

	/**
	 * Map block attributes (camelCase, per block.json) onto renderer args.
	 *
	 * @param array $attributes Block attributes.
	 * @return string HTML.
	 */
	public static function render( $attributes ) {
		$html = Formnx_Renderer::render(
			array(
				'url'         => isset( $attributes['formUrl'] ) ? $attributes['formUrl'] : '',
				'type'        => isset( $attributes['embedType'] ) ? $attributes['embedType'] : 'inline',
				'height_mode' => isset( $attributes['heightMode'] ) ? $attributes['heightMode'] : 'auto',
				'height'      => isset( $attributes['height'] ) ? $attributes['height'] : 700,
				'transparent' => ! empty( $attributes['transparentBg'] ),
				'hide_title'  => ! empty( $attributes['hideTitle'] ),
				'button_text' => ! empty( $attributes['buttonText'] ) ? $attributes['buttonText'] : __( 'Open form', 'formnx-form-builder-embed' ),
				'trigger'     => isset( $attributes['popupTrigger'] ) ? $attributes['popupTrigger'] : 'button',
				'delay'       => isset( $attributes['popupDelay'] ) ? $attributes['popupDelay'] : 4,
				'scroll'      => isset( $attributes['popupScroll'] ) ? $attributes['popupScroll'] : 60,
				'fullscreen'  => ! empty( $attributes['popupFullscreen'] ),
				'close'       => empty( $attributes['popupHideClose'] ),
			)
		);

		if ( '' === $html ) {
			return '';
		}

		return sprintf( '<div %s>%s</div>', wp_kses_data( get_block_wrapper_attributes() ), $html );
	}
}
