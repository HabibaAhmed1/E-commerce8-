
export default function FullPageLoader() {
  return (
    <div
      className="fixed inset-0 z-[999999] flex min-h-screen w-full flex-col items-center justify-center gap-5 overflow-hidden transition-colors duration-300"
      style={{
        background: "var(--bg-app)",
        color: "var(--text-primary)",
      }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full blur-[100px]"
        style={{ background: "rgba(6, 182, 212, 0.12)" }}
      />

      <div
        className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full blur-[100px]"
        style={{ background: "rgba(59, 130, 246, 0.12)" }}
      />

      {/* Loader */}
      <div
        className="relative flex h-24 w-24 items-center justify-center rounded-full border-4"
        style={{ borderColor: "var(--border-app)" }}
      >
        <div className="absolute inset-1 animate-spin rounded-full border-4 border-transparent border-b-cyan-500 border-l-cyan-500" />

        <div className="h-[55px] w-[55px] rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md" />
      </div>

      {/* Text */}
      <div className="relative text-center">
        <h2
          className="mb-2 text-[23px] font-bold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          Loading Session
        </h2>

        <p
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          Verifying authentication...
        </p>
      </div>

      {/* Dots */}
      <div className="relative mt-1 flex items-center gap-2">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-3 w-3 animate-bounce rounded-full bg-cyan-500"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
