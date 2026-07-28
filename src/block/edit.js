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

const isValidFormUrl = ( value ) => {
	try {
		const url = new URL( value );
		return ALLOWED_HOSTS.includes( url.hostname.toLowerCase() );
	} catch ( e ) {
		return false;
	}
};

const previewSrc = ( formUrl ) =>
	formUrl + ( formUrl.includes( '?' ) ? '&' : '?' ) + 'iframe=true';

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
					label={ __( 'FormNX Form', 'formnx' ) }
					instructions={ __(
						'Paste the public link of your FormNX form (Publish tab → Link).',
						'formnx'
					) }
				>
					{ urlError && (
						<Notice status="error" isDismissible={ false }>
							{ __( 'That does not look like a FormNX form URL. Example:', 'formnx' ) }{ ' ' }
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
							{ __( 'Embed form', 'formnx' ) }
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
						{ __( 'Change URL', 'formnx' ) }
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Embed', 'formnx' ) }>
					<SelectControl
						__nextHasNoMarginBottom
						label={ __( 'Embed type', 'formnx' ) }
						value={ embedType }
						options={ [
							{ label: __( 'Inline', 'formnx' ), value: 'inline' },
							{ label: __( 'Popup', 'formnx' ), value: 'popup' },
						] }
						onChange={ ( value ) => setAttributes( { embedType: value } ) }
					/>
					{ 'inline' === embedType && (
						<SelectControl
							__nextHasNoMarginBottom
							label={ __( 'Height', 'formnx' ) }
							value={ heightMode }
							options={ [
								{ label: __( 'Auto (resize to content)', 'formnx' ), value: 'auto' },
								{ label: __( 'Fixed', 'formnx' ), value: 'fixed' },
							] }
							onChange={ ( value ) => setAttributes( { heightMode: value } ) }
						/>
					) }
					{ 'inline' === embedType && 'fixed' === heightMode && (
						<NumberControl
							label={ __( 'Height (px)', 'formnx' ) }
							value={ height }
							min={ 100 }
							onChange={ ( value ) =>
								setAttributes( { height: parseInt( value, 10 ) || 700 } )
							}
						/>
					) }
				</PanelBody>

				{ 'popup' === embedType && (
					<PanelBody title={ __( 'Popup options', 'formnx' ) }>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open with a button', 'formnx' ) }
							checked={ triggers.includes( 'button' ) }
							onChange={ () => toggleTrigger( 'button' ) }
						/>
						{ triggers.includes( 'button' ) && (
							<TextControl
								__nextHasNoMarginBottom
								label={ __( 'Button text', 'formnx' ) }
								value={ buttonText }
								placeholder={ __( 'Open form', 'formnx' ) }
								onChange={ ( value ) => setAttributes( { buttonText: value } ) }
							/>
						) }
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open automatically after a delay', 'formnx' ) }
							checked={ triggers.includes( 'delayed' ) }
							onChange={ () => toggleTrigger( 'delayed' ) }
						/>
						{ triggers.includes( 'delayed' ) && (
							<NumberControl
								label={ __( 'Delay (seconds)', 'formnx' ) }
								value={ popupDelay }
								min={ 0 }
								onChange={ ( value ) =>
									setAttributes( { popupDelay: parseInt( value, 10 ) || 0 } )
								}
							/>
						) }
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Open on scroll', 'formnx' ) }
							checked={ triggers.includes( 'scroll' ) }
							onChange={ () => toggleTrigger( 'scroll' ) }
						/>
						{ triggers.includes( 'scroll' ) && (
							<NumberControl
								label={ __( 'Scroll depth (%)', 'formnx' ) }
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
							label={ __( 'Open on exit intent', 'formnx' ) }
							checked={ triggers.includes( 'exit' ) }
							onChange={ () => toggleTrigger( 'exit' ) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Fullscreen popup', 'formnx' ) }
							checked={ popupFullscreen }
							onChange={ ( value ) => setAttributes( { popupFullscreen: value } ) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							label={ __( 'Hide close button', 'formnx' ) }
							checked={ popupHideClose }
							onChange={ ( value ) => setAttributes( { popupHideClose: value } ) }
						/>
					</PanelBody>
				) }
			</InspectorControls>

			{ 'popup' === embedType ? (
				<div className="formnx-block__popup-preview">
					{ triggers.includes( 'button' ) ? (
						<button type="button" className="formnx-popup-button" disabled>
							{ buttonText || __( 'Open form', 'formnx' ) }
						</button>
					) : (
						<div className="formnx-block__popup-note">
							{ __(
								'Popup opens automatically (no visible button on the page).',
								'formnx'
							) }
						</div>
					) }
				</div>
			) : (
				<Disabled>
					<iframe
						src={ previewSrc( formUrl ) }
						title={ __( 'FormNX form preview', 'formnx' ) }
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
