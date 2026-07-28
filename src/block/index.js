import { registerBlockType } from '@wordpress/blocks';
import metadata from './block.json';
import Edit from './edit';
import './editor.scss';

const icon = (
	<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
		<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<line x1="7" y1="8.5" x2="17" y2="8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
		<line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
		<line x1="7" y1="15.5" x2="12" y2="15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	// Dynamic block: markup comes from PHP (Formnx_Renderer) at render time.
	save: () => null,
} );
