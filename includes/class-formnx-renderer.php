<?php
/**
 * Single source of truth for all FormNX embed markup.
 *
 * The Gutenberg block, the [formnx] shortcode and the Elementor widget all
 * delegate here, so the embed contract lives in exactly one place. The markup
 * mirrors the snippet FormNX itself generates (EmbedCode.vue):
 *
 *   <iframe id="formnx-{slug}-{rand}" src="{url}?iframe=true&fnxEmbed=2&fnxDynamicHeight=1"
 *           style="width:1px;min-width:100%;border:0"> + iframe-resizer + widget.js
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Renderer {

	/**
	 * Embed layout version sent to the form page as fnxEmbed. Forms still on FormNX's older
	 * design ignore it.
	 */
	const EMBED_VERSION = '2';

	/**
	 * Hosts a form URL may point at. Derived from the service constants so a
	 * wp-config.php override (local dev) is picked up automatically; the
	 * production hosts stay allowed either way.
	 *
	 * @return string[] Lower-case host names.
	 */
	public static function allowed_hosts() {
		$hosts = array( 'formnx.com', 'www.formnx.com', 'fill.formnx.com' );
		foreach ( array( FORMNX_FORM_URL, FORMNX_SITE_URL ) as $base ) {
			$host = wp_parse_url( $base, PHP_URL_HOST );
			if ( $host ) {
				$hosts[] = strtolower( $host );
			}
		}

		/**
		 * Filters the hosts FormNX embeds may load from.
		 *
		 * @param string[] $hosts Allowed host names.
		 */
		return apply_filters( 'formnx_allowed_hosts', array_values( array_unique( $hosts ) ) );
	}

	/**
	 * CSS classes of the popup button. wp-element-button makes it follow the
	 * button style of themes with a theme.json. Classic themes style the plain
	 * <button> element instead, and there WordPress's own wp-element-button rule
	 * (dark grey) would override the theme, so the class is left out.
	 *
	 * @return string
	 */
	public static function button_class() {
		return 'formnx-popup-button' . ( wp_theme_has_theme_json() ? ' wp-element-button' : '' );
	}

	/**
	 * wp_kses allowlist covering every element the renderer can emit, so
	 * callers that must echo (e.g. the Elementor widget) can escape with
	 * `wp_kses( Formnx_Renderer::render( $args ), Formnx_Renderer::allowed_html() )`.
	 *
	 * @return array
	 */
	public static function allowed_html() {
		$popup_data_attrs = array(
			'data-formnx'            => true,
			'data-formnx-trigger'    => true,
			'data-formnx-delay'      => true,
			'data-formnx-scroll'     => true,
			'data-formnx-fullscreen' => true,
			'data-formnx-close'      => true,
		);

		return array(
			'iframe' => array(
				'id'      => true,
				'src'     => true,
				'title'   => true,
				'style'   => true,
				'loading' => true,
				'allow'   => true,
			),
			'button' => array_merge(
				array(
					'type'  => true,
					'class' => true,
				),
				$popup_data_attrs
			),
			'span'   => array_merge( array( 'style' => true ), $popup_data_attrs ),
			'p'      => array( 'class' => true ),
		);
	}

	/**
	 * `safe_style_css` callback: wp_kses() drops color-scheme by default. Add it
	 * only around a wp_kses() call on the renderer's own markup.
	 *
	 * @param string[] $properties Allowed CSS properties.
	 * @return string[]
	 */
	public static function allow_color_scheme( $properties ) {
		$properties[] = 'color-scheme';
		return $properties;
	}

	/**
	 * Render an embed.
	 *
	 * @param array $args {
	 *     @type string $url         Public FormNX form URL (required).
	 *     @type string $type        'inline' or 'popup'.
	 *     @type string $height_mode 'auto' or 'fixed' (inline only).
	 *     @type int    $height      Height in px when $height_mode is 'fixed'.
	 *     @type bool   $transparent Drop the form's own background (inline only).
	 *     @type bool   $hide_title  Hide the form's logo, title and description (inline only).
	 *     @type string $button_text Popup button label.
	 *     @type string $trigger     Comma list: button,delayed,scroll,exit.
	 *     @type int    $delay       Seconds for the 'delayed' trigger.
	 *     @type int    $scroll      Scroll %% for the 'scroll' trigger.
	 *     @type bool   $fullscreen  Near-fullscreen popup.
	 *     @type bool   $close       Show the popup close button.
	 * }
	 * @return string HTML.
	 */
	public static function render( $args ) {
		$args = wp_parse_args(
			$args,
			array(
				'url'         => '',
				'type'        => 'inline',
				'height_mode' => 'auto',
				'height'      => 700,
				'transparent' => false,
				'hide_title'  => false,
				'button_text' => __( 'Open form', 'formnx-form-builder-embed' ),
				'trigger'     => 'button',
				'delay'       => 4,
				'scroll'      => 60,
				'fullscreen'  => false,
				'close'       => true,
			)
		);

		$url = self::validate_url( $args['url'] );
		if ( ! $url ) {
			// Guidance for editors; visitors see nothing rather than a broken embed.
			if ( current_user_can( 'edit_posts' ) ) {
				wp_enqueue_style( 'formnx-embed' );
				return '<p class="formnx-error">' . sprintf(
					/* translators: %s: example form URL */
					esc_html__( 'FormNX: please set a valid FormNX form URL (e.g. %s/f/your-form).', 'formnx-form-builder-embed' ),
					esc_html( untrailingslashit( FORMNX_FORM_URL ) )
				) . '</p>';
			}
			return '';
		}

		if ( 'popup' === $args['type'] ) {
			return self::render_popup( $url, $args );
		}
		return self::render_inline( $url, $args );
	}

	/**
	 * Validate and normalise a form URL: must parse and point at an allowed
	 * FormNX host. The #fragment is dropped: scripts append parameters to the
	 * end of the URL, and anything after a # never reaches the form.
	 *
	 * @param string $url Raw URL.
	 * @return string|false Clean URL or false.
	 */
	public static function validate_url( $url ) {
		$url = esc_url_raw( trim( (string) $url ), array( 'http', 'https' ) );
		if ( ! $url ) {
			return false;
		}
		$url  = explode( '#', $url, 2 )[0];
		$host = wp_parse_url( $url, PHP_URL_HOST );
		if ( ! $host || ! in_array( strtolower( $host ), self::allowed_hosts(), true ) ) {
			return false;
		}
		return $url;
	}

	/**
	 * Inline iframe embed. Auto mode ships the iframe-resizer pair; fixed mode
	 * is a plain iframe with zero JS.
	 */
	private static function render_inline( $url, $args ) {
		$is_fixed = 'fixed' === $args['height_mode'];
		// fnxDynamicHeight=0 tells formnx-widget.js to leave this frame's height alone when an
		// auto-height form is on the same page.
		$params = array(
			'iframe'           => 'true',
			'fnxEmbed'         => self::EMBED_VERSION,
			'fnxDynamicHeight' => $is_fixed ? '0' : '1',
		);
		$is_transparent = filter_var( $args['transparent'], FILTER_VALIDATE_BOOLEAN );
		if ( $is_transparent ) {
			$params['fnxTransparentBg'] = '1';
		}
		if ( filter_var( $args['hide_title'], FILTER_VALIDATE_BOOLEAN ) ) {
			$params['fnxHideTitle'] = '1';
		}
		$src = add_query_arg( $params, $url );
		$id  = 'formnx-' . self::slug_from_url( $url ) . '-' . wp_rand( 10000000, 99999999 );

		if ( $is_fixed ) {
			$height = max( 100, (int) $args['height'] );
			$style  = 'width:100%;border:0;height:' . $height . 'px;';
		} else {
			// width:1px + min-width:100% is the iframe-resizer width-calculation trick.
			$style = 'width:1px;min-width:100%;border:0;';
			wp_enqueue_script( 'formnx-iframe-resizer' );
			wp_enqueue_script( 'formnx-widget' );
		}
		if ( $is_transparent ) {
			// A theme that sets color-scheme: dark would make the browser paint the frame white.
			$style .= 'color-scheme:light;';
		}

		return sprintf(
			'<iframe id="%1$s" src="%2$s" title="%3$s" style="%4$s" loading="lazy" allow="camera; microphone"></iframe>',
			esc_attr( $id ),
			esc_url( $src ),
			esc_attr__( 'FormNX form', 'formnx-form-builder-embed' ),
			esc_attr( $style )
		);
	}

	/**
	 * Popup embed: a trigger element carrying the data-* API that the bundled
	 * formnx-popup.js picks up on DOMContentLoaded.
	 */
	private static function render_popup( $url, $args ) {
		$allowed_triggers = array( 'button', 'delayed', 'scroll', 'exit' );
		$triggers         = array_values( array_intersect(
			array_map( 'trim', explode( ',', strtolower( (string) $args['trigger'] ) ) ),
			$allowed_triggers
		) );
		if ( empty( $triggers ) ) {
			$triggers = array( 'button' );
		}

		$attrs = array(
			// formnx-popup.js adds iframe=true; fnxEmbed=2 makes the box fit the form and fill the screen on phones.
			'data-formnx'         => add_query_arg( 'fnxEmbed', self::EMBED_VERSION, $url ),
			'data-formnx-trigger' => implode( ',', $triggers ),
		);
		if ( in_array( 'delayed', $triggers, true ) ) {
			$attrs['data-formnx-delay'] = max( 0, (int) $args['delay'] );
		}
		if ( in_array( 'scroll', $triggers, true ) ) {
			$attrs['data-formnx-scroll'] = min( 100, max( 1, (int) $args['scroll'] ) );
		}
		if ( filter_var( $args['fullscreen'], FILTER_VALIDATE_BOOLEAN ) ) {
			$attrs['data-formnx-fullscreen'] = 'true';
		}
		if ( ! filter_var( $args['close'], FILTER_VALIDATE_BOOLEAN ) ) {
			$attrs['data-formnx-close'] = 'false';
		}

		$attr_html = '';
		foreach ( $attrs as $name => $value ) {
			$attr_html .= sprintf( ' %s="%s"', $name, 'data-formnx' === $name ? esc_url( $value ) : esc_attr( $value ) );
		}

		wp_enqueue_script( 'formnx-popup' );

		// Auto-only triggers (no visible button) get an invisible trigger element.
		if ( ! in_array( 'button', $triggers, true ) ) {
			return sprintf( '<span style="display:none"%s></span>', $attr_html );
		}

		wp_enqueue_style( 'formnx-embed' );

		return sprintf(
			'<button type="button" class="%s"%s>%s</button>',
			esc_attr( self::button_class() ),
			$attr_html,
			esc_html( $args['button_text'] )
		);
	}

	/**
	 * Last path segment of the form URL — mirrors how FormNX derives the slug
	 * for its own embed snippet ids.
	 */
	private static function slug_from_url( $url ) {
		$path = (string) wp_parse_url( $url, PHP_URL_PATH );
		$slug = sanitize_title( basename( untrailingslashit( $path ) ) );
		return $slug ? $slug : 'form';
	}
}
