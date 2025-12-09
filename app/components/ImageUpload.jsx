
"use client";

import { useState } from "react";

export default function ImageUpload({ onPublish }) {
  const [previewImages, setPreviewImages] = useState([]);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const mapped = files.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
      src: URL.createObjectURL(file),
      name: file.name,
    }));

    setPreviewImages(mapped);
  };

  const handlePublish = () => {
    if (!previewImages.length) return;
    const sources = previewImages.map((img) => img.src);
    onPublish?.(sources);
    setPreviewImages([]);
  };

  const handleClear = () => {
    setPreviewImages([]);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5 upload-section">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full text-center sm:w-auto sm:text-left">
          <h2 className="text-sm font-semibold tracking-tight">
            Upload images
          </h2>
          <p className="text-xs text-slate-400">
            Select multiple images, preview them and publish to the feed.
          </p>
        </div>

        <label className="w-full sm:w-auto flex justify-center sm:justify-end items-center gap-3 cursor-pointer rounded-lg border border-dashed border-slate-500 bg-slate-800/70 px-4 py-2 text-sm font-medium text-slate-50 hover:border-sky-400 hover:bg-slate-800 transition mb-3 sm:mb-0">
          <span className="text-lg">⬆️</span>
          <span className="text-sm font-medium">Choose images</span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>

      {previewImages.length > 0 && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {previewImages.map((img) => (
              <div
                key={img.id}
                className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80"
              >
                <img
                  src={img.src}
                  alt={img.name || "preview"}
                  className="h-32 w-full object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent px-2 pb-1 pt-4">
                  <p className="truncate text-[0.65rem] text-slate-200">
                    {img.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-full border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow hover:from-sky-400 hover:to-emerald-300"
            >
              Publish {previewImages.length} image
              {previewImages.length > 1 ? "s" : ""}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
