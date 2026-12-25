<?php
/**
 * Minimal Elementor widget wrapping Formnx_Renderer. Only loaded when
 * Elementor is active (see Formnx_Elementor::register_widget).
 *
 * @package FormNX
 */

defined( 'ABSPATH' ) || exit;

class Formnx_Elementor_Widget extends \Elementor\Widget_Base {

	public function get_name() {
		return 'formnx';
	}

	public function get_title() {
		return __( 'FormNX Form', 'formnx-form-builder-embed' );
	}

	public function get_icon() {
		return 'eicon-form-horizontal';
	}

	public function get_categories() {
		return array( 'general' );
	}

	public function get_keywords() {
		return array( 'form', 'formnx', 'survey', 'quiz', 'contact', 'embed' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_form',
			array( 'label' => __( 'FormNX Form', 'formnx-form-builder-embed' ) )
		);

		$this->add_control(
			'form_url',
			array(
				'label'       => __( 'Form URL', 'formnx-form-builder-embed' ),
				'type'        => \Elementor\Controls_Manager::TEXT,
				'placeholder' => untrailingslashit( FORMNX_FORM_URL ) . '/f/your-form',
				'description' => __( 'Paste the public link of your FormNX form (Share tab → Copy Link).', 'formnx-form-builder-embed' ),
				'label_block' => true,
			)
		);

		$this->add_control(
			'embed_type',
			array(
				'label'   => __( 'Embed type', 'formnx-form-builder-embed' ),
				'type'    => \Elementor\Controls_Manager::SELECT,
				'default' => 'inline',
				'options' => array(
					'inline' => __( 'Inline', 'formnx-form-builder-embed' ),
					'popup'  => __( 'Popup', 'formnx-form-builder-embed' ),
				),
			)
		);

		$this->add_control(
			'height_mode',
			array(
				'label'     => __( 'Height', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SELECT,
				'default'   => 'auto',
				'options'   => array(
					'auto'  => __( 'Auto (resize to content)', 'formnx-form-builder-embed' ),
					'fixed' => __( 'Fixed', 'formnx-form-builder-embed' ),
				),
				'condition' => array( 'embed_type' => 'inline' ),
			)
		);

		$this->add_control(
			'height',
			array(
				'label'     => __( 'Height (px)', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::NUMBER,
				'default'   => 700,
				'min'       => 100,
				'condition' => array(
					'embed_type'  => 'inline',
					'height_mode' => 'fixed',
				),
			)
		);

		$this->add_control(
			'transparent_bg',
			array(
				'label'       => __( 'Transparent background', 'formnx-form-builder-embed' ),
				'type'        => \Elementor\Controls_Manager::SWITCHER,
				'default'     => '',
				'description' => __( 'Your website shows behind the form. Check that the form\'s text is readable on your page.', 'formnx-form-builder-embed' ),
				'condition'   => array( 'embed_type' => 'inline' ),
			)
		);

		$this->add_control(
			'hide_title',
			array(
				'label'       => __( 'Hide form title', 'formnx-form-builder-embed' ),
				'type'        => \Elementor\Controls_Manager::SWITCHER,
				'default'     => '',
				'description' => __( 'Hides the logo, title and description, for pages that already have a heading. Works with forms on the new look.', 'formnx-form-builder-embed' ),
				'condition'   => array( 'embed_type' => 'inline' ),
			)
		);

		$this->add_control(
			'trigger_button',
			array(
				'label'     => __( 'Open with a button', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => 'yes',
				'separator' => 'before',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->add_control(
			'button_text',
			array(
				'label'     => __( 'Button text', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::TEXT,
				'default'   => __( 'Open form', 'formnx-form-builder-embed' ),
				'condition' => array(
					'embed_type'     => 'popup',
					'trigger_button' => 'yes',
				),
			)
		);

		$this->add_control(
			'trigger_delayed',
			array(
				'label'     => __( 'Open automatically after a delay', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => '',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->add_control(
			'popup_delay',
			array(
				'label'     => __( 'Delay (seconds)', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::NUMBER,
				'default'   => 4,
				'min'       => 0,
				'condition' => array(
					'embed_type'      => 'popup',
					'trigger_delayed' => 'yes',
				),
			)
		);

		$this->add_control(
			'trigger_scroll',
			array(
				'label'     => __( 'Open on scroll', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => '',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->add_control(
			'popup_scroll',
			array(
				'label'     => __( 'Scroll depth (%)', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::NUMBER,
				'default'   => 60,
				'min'       => 1,
				'max'       => 100,
				'condition' => array(
					'embed_type'     => 'popup',
					'trigger_scroll' => 'yes',
				),
			)
		);

		$this->add_control(
			'trigger_exit',
			array(
				'label'     => __( 'Open on exit intent', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => '',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->add_control(
			'popup_fullscreen',
			array(
				'label'     => __( 'Fullscreen popup', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => '',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->add_control(
			'popup_hide_close',
			array(
				'label'     => __( 'Hide close button', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::SWITCHER,
				'default'   => '',
				'condition' => array( 'embed_type' => 'popup' ),
			)
		);

		$this->end_controls_section();
	}

	/**
	 * Popup triggers switched on in the panel, as the comma list the renderer
	 * takes. With every switch off the renderer falls back to the button, so a
	 * popup can always be opened.
	 *
	 * @param array $settings Widget settings.
	 * @return string
	 */
	private function get_triggers( $settings ) {
		$triggers = array();
		foreach ( array( 'button', 'delayed', 'scroll', 'exit' ) as $trigger ) {
			if ( ! empty( $settings[ 'trigger_' . $trigger ] ) ) {
				$triggers[] = $trigger;
			}
		}
		return $triggers ? implode( ',', $triggers ) : 'button';
	}

	protected function render() {
		$settings = $this->get_settings_for_display();
		$triggers = $this->get_triggers( $settings );

		$html = Formnx_Renderer::render(
			array(
				'url'         => isset( $settings['form_url'] ) ? $settings['form_url'] : '',
				'type'        => isset( $settings['embed_type'] ) ? $settings['embed_type'] : 'inline',
				'height_mode' => isset( $settings['height_mode'] ) ? $settings['height_mode'] : 'auto',
				'height'      => isset( $settings['height'] ) ? $settings['height'] : 700,
				'transparent' => ! empty( $settings['transparent_bg'] ),
				'hide_title'  => ! empty( $settings['hide_title'] ),
				'button_text' => ! empty( $settings['button_text'] ) ? $settings['button_text'] : __( 'Open form', 'formnx-form-builder-embed' ),
				'trigger'     => $triggers,
				// Not empty(): 0 seconds is a valid delay. A cleared field falls back to the default.
				'delay'       => isset( $settings['popup_delay'] ) && is_numeric( $settings['popup_delay'] ) ? $settings['popup_delay'] : 4,
				'scroll'      => ! empty( $settings['popup_scroll'] ) ? $settings['popup_scroll'] : 60,
				'fullscreen'  => ! empty( $settings['popup_fullscreen'] ),
				'close'       => empty( $settings['popup_hide_close'] ),
			)
		);

		add_filter( 'safe_style_css', array( 'Formnx_Renderer', 'allow_color_scheme' ) );
		echo wp_kses( $html, Formnx_Renderer::allowed_html() );
		remove_filter( 'safe_style_css', array( 'Formnx_Renderer', 'allow_color_scheme' ) );

		// A popup without a button is invisible, which would leave nothing to click in the editor.
		// With an invalid URL the renderer has already printed its own message.
		$is_popup = isset( $settings['embed_type'] ) && 'popup' === $settings['embed_type'];
		$is_valid = isset( $settings['form_url'] ) && Formnx_Renderer::validate_url( $settings['form_url'] );
		if ( $is_popup && $is_valid && ! in_array( 'button', explode( ',', $triggers ), true ) && \Elementor\Plugin::$instance->editor->is_edit_mode() ) {
			echo '<p>' . esc_html__( 'Popup opens automatically (no visible button on the page).', 'formnx-form-builder-embed' ) . '</p>';
		}
	}
}
