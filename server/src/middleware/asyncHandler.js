// Wraps an async route handler so a rejected promise is forwarded to Express's
// error middleware instead of becoming an unhandled rejection (Express 4 only
// auto-catches synchronous throws). Sync handlers don't need this.
export function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}
