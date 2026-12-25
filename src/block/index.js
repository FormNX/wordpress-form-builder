/* eslint-disable jsdoc/check-tag-names -- Babel options, not JSDoc. */
/*
 * Classic JSX: the default (automatic) output needs WordPress's react-jsx-runtime
 * script, which only exists from 6.6. Without it the block is missing on 6.2-6.5.
 */
/** @jsxRuntime classic */
/** @jsx createElement */
/* eslint-enable jsdoc/check-tag-names */

import { registerBlockType } from '@wordpress/blocks';
import { createElement } from '@wordpress/element';
import metadata from './block.json';
import Edit from './edit';
import './editor.scss';

// FormNX logo mark (48x48). The wider viewBox adds the padding other block icons have.
const icon = (
	<svg viewBox="-6 -6 60 60" xmlns="http://www.w3.org/2000/svg">
		<path
			fill="currentColor"
			fillRule="evenodd"
			d="M11 0h26a11 11 0 0 1 11 11v26a11 11 0 0 1-11 11h-26a11 11 0 0 1-11-11v-26a11 11 0 0 1 11-11zM13 9h22a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-22a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5zM14.5 13h0a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-0a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5zM13 29h10a5 5 0 0 1 5 5v0a5 5 0 0 1-5 5h-10a5 5 0 0 1-5-5v-0a5 5 0 0 1 5-5z"
		/>
	</svg>
);

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	// Dynamic block: markup comes from PHP (Formnx_Renderer) at render time.
	save: () => null,
} );
