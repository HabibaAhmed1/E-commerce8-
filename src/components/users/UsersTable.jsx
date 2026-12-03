
import UserIcon from "./UserIcon";

export default function UsersTable({
  users,
  getRole,
  onEdit,
  onToggleRole,
  onDelete,
  deletingId,
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[var(--border-app)] bg-[var(--bg-surface)] shadow-[var(--shadow-lg)]">
      <div className="flex flex-col gap-2 border-b border-[var(--border-app)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          All Users
        </h2>

        <span className="text-sm text-[var(--text-secondary)]">
          {users.length} users
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-[var(--bg-app)]">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-[var(--text-secondary)]">
                User
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-[var(--text-secondary)]">
                Role
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-[var(--text-secondary)]">
                Verified
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-[var(--text-secondary)]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => {
              const userId = user._id || user.id;
              const username = user.username || "Unnamed User";
              const role = getRole(user);

              return (
                <tr
                  key={userId || user.email}
                  className="border-t border-[var(--border-app)] transition hover:bg-[var(--bg-surface-secondary)]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--bg-surface-secondary)] text-lg font-bold text-[var(--text-secondary)]">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={username}
                            className="h-full w-full object-cover"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          username.charAt(0).toUpperCase()
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--text-primary)]">
                          {username}
                        </p>

                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          {user.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        role === "admin"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                          : "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300"
                      }`}
                    >
                      {role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {user.isVerified ? (
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        <UserIcon name="check" size={19} />
                        Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <UserIcon
                          name="x"
                          size={19}
                          className="text-pink-500"
                        />
                        No
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        title="Edit user"
                        onClick={() => onEdit(user)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-white transition hover:bg-blue-600"
                      >
                        <UserIcon name="edit" size={17} />
                      </button>

                      <button
                        type="button"
                        title="Toggle role (interface only)"
                        onClick={() => onToggleRole(user)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white transition hover:bg-emerald-600"
                      >
                        <UserIcon name="shield" size={17} />
                      </button>

                      <button
                        type="button"
                        title="Delete user"
                        disabled={!userId || deletingId === userId}
                        onClick={() => onDelete(user)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500 text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === userId ? (
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                          <UserIcon name="trash" size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <UserIcon
                      name="users"
                      size={36}
                      className="text-[var(--text-muted)]"
                    />

                    <p className="font-semibold text-[var(--text-primary)]">
                      No users found
                    </p>

                    <p className="text-sm text-[var(--text-secondary)]">
                      Try another search or add a new user.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
