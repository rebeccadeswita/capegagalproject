// Temporary holding page. The real landing page with the waitlist replaces it next
// (see the 2-week MVP plan). The look follows design/prototype.html.
export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "var(--deep)",
        color: "#fff6f0",
        padding: "24px max(5vw, 16px)",
      }}
    >
      <div style={{ maxWidth: 640 }}>
        <p style={{ fontWeight: 700, fontSize: 20, margin: "0 0 24px" }}>
          cape<span style={{ color: "var(--sun)" }}>gagal</span>project
        </p>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 52px)" }}>Pernah gagal? Mulai lagi, dan buktikan.</h1>
        <p style={{ fontSize: 18, color: "#f1dcd2" }}>
          Failed before? Start again, and show it. Segera hadir / Coming soon.
        </p>
      </div>
    </main>
  );
}
