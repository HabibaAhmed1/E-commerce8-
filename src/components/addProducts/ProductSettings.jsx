
export default function ProductSettings({ formData, onChange }) {
  return (
    <div className="flex flex-wrap gap-4">
      <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700 transition dark:bg-slate-800 dark:text-slate-300">
        <input
          type="checkbox"
          name="featured"
          checked={formData.featured}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-500"
        />
        Featured
      </label>

      <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700 transition dark:bg-slate-800 dark:text-slate-300">
        <input
          type="checkbox"
          name="isActive"
          checked={formData.isActive}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-500"
        />
        Active
      </label>
    </div>
  );
}
