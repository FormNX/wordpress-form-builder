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
			'button_text',
			array(
				'label'     => __( 'Button text', 'formnx-form-builder-embed' ),
				'type'      => \Elementor\Controls_Manager::TEXT,
				'default'   => __( 'Open form', 'formnx-form-builder-embed' ),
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

		$this->end_controls_section();
	}

	protected function render() {
		$settings = $this->get_settings_for_display();

		$html = Formnx_Renderer::render(
			array(
				'url'         => isset( $settings['form_url'] ) ? $settings['form_url'] : '',
				'type'        => isset( $settings['embed_type'] ) ? $settings['embed_type'] : 'inline',
				'height_mode' => isset( $settings['height_mode'] ) ? $settings['height_mode'] : 'auto',
				'height'      => isset( $settings['height'] ) ? $settings['height'] : 700,
				'button_text' => ! empty( $settings['button_text'] ) ? $settings['button_text'] : __( 'Open form', 'formnx-form-builder-embed' ),
				'fullscreen'  => ! empty( $settings['popup_fullscreen'] ),
			)
		);

		echo wp_kses( $html, Formnx_Renderer::allowed_html() );
	}
}
