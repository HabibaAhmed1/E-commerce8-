
import UserIcon from "./UserIcon";
import UserFormField from "./UserFormField";

export default function UserModal({
  mode,
  form,
  onChange,
  onSubmit,
  onClose,
  loading,
}) {
  const isCreate = mode === "create";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-modal-title"
        className="my-auto w-full max-w-lg rounded-3xl border border-[var(--border-app)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-2xl)]"
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2
              id="user-modal-title"
              className="text-xl font-bold text-[var(--text-primary)]"
            >
              {isCreate ? "Create New User" : "Edit User"}
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {isCreate
                ? "Enter the details to add a new user."
                : "Update the user's information below."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-xl p-2 text-[var(--text-secondary)] transition hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] disabled:opacity-50"
          >
            <UserIcon name="close" size={21} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <UserFormField
            label="Username"
            name="username"
            value={form.username}
            onChange={onChange}
            placeholder="Enter username"
            required
          />

          {isCreate && (
            <>
              <UserFormField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="Enter email address"
                required
              />

              <UserFormField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={onChange}
                placeholder="Enter password"
                minLength={6}
                required
              />
            </>
          )}

          <UserFormField
            label="Phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={onChange}
            placeholder="Enter phone number"
          />

          {!isCreate && (
            <UserFormField
              label="Avatar URL"
              name="avatar"
              type="url"
              value={form.avatar}
              onChange={onChange}
              placeholder="https://example.com/avatar.png"
            />
          )}

          {isCreate && (
            <p className="text-xs text-[var(--text-secondary)]">
              * Required fields
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-[var(--border-app)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-app)] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[var(--color-cyan-500)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-cyan-600)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? isCreate
                  ? "Creating..."
                  : "Saving..."
                : isCreate
                  ? "Create User"
                  : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
