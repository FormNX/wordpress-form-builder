import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
} from '@wordpress/block-editor';
import {
	Placeholder,
	TextControl,
	Button,
	PanelBody,
	SelectControl,
	ToggleControl,
	Disabled,
	ToolbarGroup,
	ToolbarButton,
	Notice,
	__experimentalNumberControl as NumberControl,
} from '@wordpress/components';
import { useState } from '@wordpress/element';

/*
 * Allowed hosts + example URL are localized from PHP (Formnx_Block::register)
 * so a FORMNX_FORM_URL override in wp-config.php is respected in the editor.
 */
const config = window.formnxBlock || {};
const ALLOWED_HOSTS = config.allowedHosts || [ 'formnx.com', 'www.formnx.com', 'fill.formnx.com' ];
const EXAMPLE_URL = ( config.formUrl || 'https://fill.formnx.com' ) + '/f/your-form';
const BUTTON_CLASS = config.buttonClass || 'formnx-popup-button';

const isValidFormUrl = ( value ) => {
	try {
		const url = new URL( value );
		return ALLOWED_HOSTS.includes( url.hostname.toLowerCase() );
	} catch ( e ) {
		return false;
	}
};

// Drop any #fragment first: parameters added after it never reach the form.
const previewSrc = ( formUrl ) => {
	const base = formUrl.split( '#' )[ 0 ];
	return base + ( base.includes( '?' ) ? '&' : '?' ) + 'iframe=true&fnxEmbed=2';
};

export default function Edit( { attributes, setAttributes } ) {
	const {
		formUrl,
		embedType,
		heightMode,
		height,
		buttonText,
		popupTrigger,
		popupDelay,
		popupScroll,
		popupFullscreen,
		popupHideClose,
	} = attributes;

	const [ urlInput, setUrlInput ] = useState( formUrl );
	const [ isEditingUrl, setIsEditingUrl ] = useState( ! formUrl );
	const [ urlError, setUrlError ] = useState( false );

	const blockProps = useBlockProps( { className: 'formnx-block' } );

	const triggers = ( popupTrigger || 'button' ).split( ',' ).filter( Boolean );
	const toggleTrigger = ( name ) => {
		const next = triggers.includes( name )
			? triggers.filter( ( t ) => t !== name )
			: [ ...triggers, name ];
		setAttributes( { popupTrigger: next.join( ',' ) || 'button' } );
	};

	const applyUrl = () => {
		const value = ( urlInput || '' ).trim();
		if ( ! isValidFormUrl( value ) ) {
			setUrlError( true );
			return;
		}
		setUrlError( false );
		setAttributes( { formUrl: value } );
		setIsEditingUrl( false );
	};

	if ( isEditingUrl ) {
		return (
			<div { ...blockProps }>
				<Placeholder
					label={ __( 'FormNX Form', 'formnx-form-builder-embed' ) }
					instructions={ __(
						'Paste the public link of your FormNX form (Share tab → Copy Link).',
						'formnx-form-builder-embed'
					) }
				>
					{ urlError && (
						<Notice status="error" isDismissible={ false }>
							{ __( 'That does not look like a FormNX form URL. Example:', 'formnx-form-builder-embed' ) }{ ' ' }
							{ EXAMPLE_URL }
						</Notice>
					) }
					<div className="formnx-block__url-row">
						<TextControl
							__nextHasNoMarginBottom
							value={ urlInput }
							onChange={ setUrlInput }
							placeholder={ EXAMPLE_URL }
							onKeyDown={ ( event ) => {
								if ( 'Enter' === event.key ) {
									event.preventDefault();
									applyUrl();
								}
							} }
						/>
						<Button variant="primary" onClick={ applyUrl }>
							{ __( 'Embed form', 'formnx-form-builder-embed' ) }
						</Button>
					</div>
				</Placeholder>
			</div>
		);
	}

	return (
		<div { ...blockProps }>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						onClick={ () => {
							setUrlInput( formUrl );
							setIsEditingUrl( true );
						} }
					>
						{ __( 'Change URL', 'formnx-form-builder-embed' ) }
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Embed', 'formnx-form-builder-embed' ) }>
					<SelectControl
						__nextHasNoMarginBottom
						label={ __( 'Embed type', 'formnx-form-builder-embed' ) }
						value={ embedType }
						options={ [
							{ label: __( 'Inline', 'formnx-form-builder-embed' ), value: 'inline' },
							{ label: __( 'Popup', 'formnx-form-builder-embed' ), value: 'popup' },
						] }
						onChange={ ( value ) => setAttributes( { embedType: value } ) }
					/>
					{ 'inline' === embedType && (
						<SelectControl
							__nextHasNoMarginBottom
							label={ __( 'Height', 'formnx-form-builder-embed' ) }
							value={ heightMode }
							options={ [
								{ label: __( 'Auto (resize to content)', 'formnx-form-builder-embed' ), value: 'auto' },
								{ label: __( 'Fixed', 'formnx-form-builder-embed' ), value: 'fixed' },
							] }
							onChange={ ( value ) => setAttributes( { heightMode: value } ) }
						/>
					) }
					{ 'inline' === embedType && 'fixed' === heightMode && (
						<NumberControl
							label={ __( 'Height (px)', 'formnx-form-builder-embed' ) }
							value={ height }
							min={ 100 }
							onChange={ ( value ) =>
								setAttributes( { height: parseInt( value, 10 ) || 700 } )
							}
						/>
					) }
				</PanelBody>

				{ 'popup' === embedType && (
					<PanelBody title={ __( 'Popup options', 'formnx-form-builder-embed' ) }>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open with a button', 'formnx-form-builder-embed' ) }
							checked={ triggers.includes( 'button' ) }
							onChange={ () => toggleTrigger( 'button' ) }
						/>
						{ triggers.includes( 'button' ) && (
							<TextControl
								__nextHasNoMarginBottom
								label={ __( 'Button text', 'formnx-form-builder-embed' ) }
								value={ buttonText }
								placeholder={ __( 'Open form', 'formnx-form-builder-embed' ) }
								onChange={ ( value ) => setAttributes( { buttonText: value } ) }
							/>
						) }
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open automatically after a delay', 'formnx-form-builder-embed' ) }
							checked={ triggers.includes( 'delayed' ) }
							onChange={ () => toggleTrigger( 'delayed' ) }
						/>
						{ triggers.includes( 'delayed' ) && (
							<NumberControl
								label={ __( 'Delay (seconds)', 'formnx-form-builder-embed' ) }
								value={ popupDelay }
								min={ 0 }
								onChange={ ( value ) =>
									setAttributes( { popupDelay: parseInt( value, 10 ) || 0 } )
								}
							/>
						) }
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open on scroll', 'formnx-form-builder-embed' ) }
							checked={ triggers.includes( 'scroll' ) }
							onChange={ () => toggleTrigger( 'scroll' ) }
						/>
						{ triggers.includes( 'scroll' ) && (
							<NumberControl
								label={ __( 'Scroll depth (%)', 'formnx-form-builder-embed' ) }
								value={ popupScroll }
								min={ 1 }
								max={ 100 }
								onChange={ ( value ) =>
									setAttributes( { popupScroll: parseInt( value, 10 ) || 60 } )
								}
							/>
						) }
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open on exit intent', 'formnx-form-builder-embed' ) }
							checked={ triggers.includes( 'exit' ) }
							onChange={ () => toggleTrigger( 'exit' ) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Fullscreen popup', 'formnx-form-builder-embed' ) }
							checked={ popupFullscreen }
							onChange={ ( value ) => setAttributes( { popupFullscreen: value } ) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Hide close button', 'formnx-form-builder-embed' ) }
							checked={ popupHideClose }
							onChange={ ( value ) => setAttributes( { popupHideClose: value } ) }
						/>
					</PanelBody>
				) }
			</InspectorControls>

			{ 'popup' === embedType ? (
				<div className="formnx-block__popup-preview">
					{ triggers.includes( 'button' ) ? (
						<button type="button" className={ BUTTON_CLASS } disabled>
							{ buttonText || __( 'Open form', 'formnx-form-builder-embed' ) }
						</button>
					) : (
						<div className="formnx-block__popup-note">
							{ __(
								'Popup opens automatically (no visible button on the page).',
								'formnx-form-builder-embed'
							) }
						</div>
					) }
				</div>
			) : (
				<Disabled>
					<iframe
						src={ previewSrc( formUrl ) }
						title={ __( 'FormNX form preview', 'formnx-form-builder-embed' ) }
						style={ {
							width: '100%',
							border: 0,
							height: 'fixed' === heightMode ? height : 500,
						} }
					/>
				</Disabled>
			) }
		</div>
	);
}
