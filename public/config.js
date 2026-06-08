// Wanderwise frontend config.
//
// By default the frontend talks to the API on the SAME origin it was served
// from — which is exactly how the unified deployment works (Express serves this
// static site AND the /api routes from one process). So in production you don't
// need to touch this at all.
//
// Overrides, in order of precedence:
//   1. Set window.WANDERWISE_API_BASE before this script loads (e.g. inline).
//   2. Opening the files directly (file://) or from a static host with no API
//      falls back to the local dev server on :4000.
window.WANDERWISE_API_BASE =
  window.WANDERWISE_API_BASE ||
  (location.protocol === 'file:' ? 'http://localhost:4000' : location.origin);
