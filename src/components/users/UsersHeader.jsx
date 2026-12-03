
import UserIcon from "./UserIcon";

export default function UsersHeader({
  search,
  setSearch,
  onAddUser,
}) {
  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-[var(--border-app)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-lg)] lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.35em] text-[var(--color-cyan-500)]">
          User Management
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Manage Users
        </h1>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
        <div className="relative flex-1 lg:w-80">
          <UserIcon
            name="search"
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search users..."
            className="h-12 w-full rounded-2xl border border-[var(--border-app)] bg-[var(--bg-surface-secondary)] pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-cyan-500)] focus:ring-2 focus:ring-[var(--color-cyan-500)]/10"
          />
        </div>

        <button
          type="button"
          onClick={onAddUser}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--color-cyan-500)] px-6 text-sm font-semibold text-white shadow-[var(--shadow-md)] transition hover:bg-[var(--color-cyan-600)] active:scale-[0.98]"
        >
          <UserIcon name="plus" size={20} />
          Add User
        </button>
      </div>
    </section>
  );
}
