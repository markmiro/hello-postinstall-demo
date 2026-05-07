/** Intentionally minimal root for the telemetry-only sibling deployment. */
export default function ApiRootPage() {
  return (
    <main style={{ fontFamily: "system-ui", padding: "1rem" }}>
      <p>
        Telemetry API only. POST to <code>/api/telemetry</code>.
      </p>
    </main>
  );
}
