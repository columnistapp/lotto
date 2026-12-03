/*
 * COLUMNIST STORE AVAILABILITY
 * true  = active, clickable, and eligible for automatic device redirection
 * false = shown as inactive, with no link and no automatic redirection
 *
 * When a store is ready, change only its value from false to true.
 */
window.COLUMNIST_STORE_CONFIG = Object.freeze({
  ios: false,
  macos: false,
  android: false,
  huawei: false,
  windows: false,
  harmony: false
});

/* Inactive stores whose publication plans are on hold. Active stores take precedence. */
window.COLUMNIST_STORE_ON_HOLD = Object.freeze({
  huawei: true,
  harmony: true
});
