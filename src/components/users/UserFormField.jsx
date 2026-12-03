
export default function UserFormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  minLength,
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        className="h-12 w-full rounded-xl border border-[var(--border-app)] bg-[var(--bg-surface-secondary)] px-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-cyan-500)] focus:ring-2 focus:ring-[var(--color-cyan-500)]/10"
      />
    </label>
  );
}
