import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        textAlign: "center",
        background: "#fff8f0",
        color: "#32140f",
      }}
    >
      <h1
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: "36px",
          color: "#4a1a14",
          marginBottom: "12px",
        }}
      >
        Page Not Found
      </h1>
      <p style={{ maxWidth: "460px", color: "#765950", marginBottom: "24px" }}>
        The page you are looking for could not be found. Return to the home page
        or explore our blog.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Link className="button button--gold" href="/">
          Go to Home
        </Link>
        <Link className="blog-read-more-btn" href="/blog">
          Visit Blog
        </Link>
      </div>
    </main>
  );
}
