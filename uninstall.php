<?php
/**
 * Uninstall cleanup. The plugin stores no options yet. formnx_settings arrives
 * with the connected mode in a later version and is removed here so this file
 * never needs a migration.
 *
 * @package FormNX
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'formnx_settings' );
