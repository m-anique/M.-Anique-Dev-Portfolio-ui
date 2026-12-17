export default function WhatsAppButton() {
  const number = "923116319211";
  const text = encodeURIComponent("Hi, I found your portfolio and need a website.");
  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 1000,
        background: "#25D366",
        color: "#fff",
        padding: "12px 18px",
        borderRadius: 999,
        fontWeight: 600,
        textDecoration: "none",
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
      }}
    >
      WhatsApp Me
    </a>
  );
}
