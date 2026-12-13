"use client";

import { GalleryBlockForm } from "./GalleryBlockForm";

export function GalleryAdminForm() {
  return (
    <div className="rounded-2xl border border-line bg-card p-6">
      <h2 className="mb-4 font-display text-lg font-bold">새 갤러리 글</h2>
      <GalleryBlockForm mode="create" />
    </div>
  );
}
