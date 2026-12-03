
export default function LoadingSpinner({
  message = "Loading...",
}) {
  return (
    <div
      className="w-full min-h-[calc(100vh-58px)] px-6 py-8 transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg-app)",
        color: "var(--text-primary)",
      }}
    >
      {/* Loading Animation */}
      <div className="flex flex-col items-center justify-center pt-1">
        <div
          className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full shadow-[0_15px_35px_rgba(6,182,212,0.18)]"
          style={{
            backgroundColor: "var(--bg-surface-secondary)",
          }}
        >
          <div className="absolute inset-0 animate-spin rounded-full border-[4px] border-transparent border-t-cyan-500" />

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-2xl text-white shadow-lg">
            ✦
          </div>
        </div>

        <h2
          className="text-xl font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          Koda Dashboard
        </h2>

        <p
          className="mt-2 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {message}
        </p>
      </div>

      {/* Skeleton Cards */}
      <div className="mx-auto mt-10 w-full max-w-[1100px] animate-pulse">

        {/* Main Skeleton Card */}
        <div
          className="w-full rounded-[26px] border p-6 shadow-lg shadow-slate-900/10"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-app)",
          }}
        >
          <div
            className="h-5 w-40 rounded-full"
            style={{
              backgroundColor: "var(--bg-surface-secondary)",
            }}
          />

          <div
            className="mt-4 h-10 w-72 max-w-full rounded-xl"
            style={{
              backgroundColor: "var(--bg-surface-secondary)",
            }}
          />

          <div
            className="mt-3 h-4 w-56 rounded-full"
            style={{
              backgroundColor: "var(--bg-surface-secondary)",
            }}
          />
        </div>

        {/* Four Skeleton Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="min-h-[180px] w-full rounded-[26px] border p-6 shadow-lg shadow-slate-900/10"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-app)",
              }}
            >
              <div
                className="h-5 w-24 rounded-full"
                style={{
                  backgroundColor: "var(--bg-surface-secondary)",
                }}
              />

              <div
                className="mt-5 h-10 w-28 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-surface-secondary)",
                }}
              />

              <div
                className="mt-4 h-4 w-32 rounded-full"
                style={{
                  backgroundColor: "var(--bg-surface-secondary)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
