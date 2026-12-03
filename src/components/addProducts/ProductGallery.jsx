
export default function ProductGallery({
  images,
  previewUrls,
  onImagesChange,
  onRemoveImage,
}) {
  return (
    <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg transition-colors md:p-8 dark:border-slate-700 dark:bg-[#0f172a]">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-2xl text-cyan-500 dark:bg-cyan-950/50">
          <span>▧</span>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Gallery
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Upload multiple images and preview instantly.
          </p>
        </div>
      </div>

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="mb-5 grid grid-cols-2 gap-4">
          {images.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700"
            >
              <img
                src={previewUrls[index]}
                alt={`Product ${index + 1}`}
                className="h-48 w-full object-cover"
              />

              <div className="flex items-center justify-between bg-white p-3 dark:bg-slate-800">
                <span className="text-xs uppercase tracking-widest text-slate-400">
                  Image {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => onRemoveImage(index)}
                  className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-950"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cyan-200 bg-cyan-50/50 p-6 text-center transition hover:border-cyan-400 hover:bg-cyan-50 dark:border-cyan-900 dark:bg-cyan-950/20 dark:hover:border-cyan-700 dark:hover:bg-cyan-950/40">
        <span className="mb-3 text-3xl text-cyan-500">▧</span>

        <span className="font-semibold text-slate-800 dark:text-slate-100">
          Upload images
        </span>

        <span className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          PNG, JPG, WEBP · maximum 5 images
        </span>

        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={onImagesChange}
          className="hidden"
        />
      </label>

      {/* Information Note */}
      <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/25">
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          ✧ Senior UX
        </p>

        <p className="mt-2 text-sm leading-relaxed text-emerald-600 dark:text-emerald-300/80">
          Optimized product creation experience with responsive design and
          smooth interactions.
        </p>
      </div>
    </section>
  );
}
