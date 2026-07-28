<?php
/**
 * Uninstall cleanup. v1.0 stores no options; formnx_settings arrives with the
 * connected mode (v1.1) and is removed here so this file never needs a
 * migration.
 *
 * @package FormNX
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'formnx_settings' );
