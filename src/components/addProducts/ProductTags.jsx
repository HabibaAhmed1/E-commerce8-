
export default function ProductTags({
  tags,
  tagInput,
  onTagInputChange,
  onAddTag,
  onRemoveTag,
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
      <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        Tags
      </label>

      <div className="flex gap-2">
        <input
          value={tagInput}
          onChange={(e) => onTagInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAddTag();
            }
          }}
          placeholder="Type a tag and press +"
          className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />

        <button
          type="button"
          onClick={onAddTag}
          className="h-14 w-14 shrink-0 rounded-2xl bg-slate-700 text-2xl text-white transition hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500"
        >
          +
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-2 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300"
          >
            {tag}

            <button
              type="button"
              onClick={() => onRemoveTag(tag)}
              className="text-cyan-700 transition hover:text-rose-600 dark:text-cyan-300 dark:hover:text-rose-400"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Tags are displayed here but are not sent to the API yet because its
        current validation rejects the submitted format.
      </p>
    </div>
  );
}
