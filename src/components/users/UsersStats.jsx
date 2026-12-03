
import UserIcon from "./UserIcon";

export default function UsersStats({ stats }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="flex min-h-[114px] items-center justify-between rounded-3xl border border-[var(--border-app)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-lg)] transition hover:-translate-y-1"
        >
          <div>
            <p className="mb-2 text-sm font-medium text-[var(--text-secondary)]">
              {stat.label}
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {stat.value}
            </h2>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-cyan-500)] text-white">
            <UserIcon name={stat.icon} size={25} />
          </div>
        </article>
      ))}
    </section>
  );
}
