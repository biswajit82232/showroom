export default function AdminNotFound() {
  return (
    <div className="stack">
      <h1 className="model-name">Not found</h1>
      <p className="lede">That model is not in the list.</p>
      <p className="back-row">
        <a href="/admin">All models</a>
      </p>
    </div>
  );
}
