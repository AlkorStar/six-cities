export function OfferLoaderFallback() {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true" />
      <span className="loader__text">Loading offer…</span>
    </div>
  );
}
