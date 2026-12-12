"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateGalleryPost,
  setGalleryPublished,
  deleteGalleryPost,
  type AdminState,
} from "@/app/admin/actions";
import { compressImage } from "@/lib/compress-image";

export type GalleryAdminRow = {
  id: string;
  title: string;
  body: string | null;
  images: string[];
  published: boolean;
  created_at: string;
};

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-court-bright";

function EditForm({ post, onDone }: { post: GalleryAdminRow; onDone: () => void }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<AdminState, FormData>(
    updateGalleryPost,
    {},
  );
  const [compressing, setCompressing] = useState(false);
  const [keep, setKeep] = useState<string[]>(post.images);

  useEffect(() => {
    if (state.ok) {
      router.refresh();
      onDone();
    }
  }, [state.ok, router, onDone]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("images") as HTMLInputElement | null;
    const files = input?.files ? Array.from(input.files) : [];

    const fd = new FormData(form);
    fd.delete("keep");
    for (const url of keep) fd.append("keep", url);
    if (files.length > 0) {
      setCompressing(true);
      try {
        fd.delete("images");
        for (const f of files) {
          const c = await compressImage(f);
          fd.append("images", c, c.name);
        }
      } finally {
        setCompressing(false);
      }
    }
    action(fd);
  }

  const busy = pending || compressing;

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input type="hidden" name="id" value={post.id} />
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted">제목</label>
        <input name="title" required defaultValue={post.title} className={fieldClass} />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted">내용 (선택)</label>
        <textarea name="body" rows={3} defaultValue={post.body ?? ""} className={fieldClass} />
      </div>

      <div>
        <p className="mb-1.5 text-xs font-semibold text-muted">
          지금 사진 ({keep.length}/{post.images.length}장 유지) · 사진의 ✕를 누르면 저장할 때 삭제됩니다
        </p>
        <div className="flex flex-wrap gap-2">
          {post.images.map((url) => {
            const kept = keep.includes(url);
            return (
              <div
                key={url}
                className={`relative h-20 w-20 overflow-hidden rounded-lg bg-court-deep ${kept ? "" : "opacity-30"}`}
              >
                <Image src={url} alt="" fill sizes="80px" className="object-cover" />
                <button
                  type="button"
                  onClick={() =>
                    setKeep((prev) =>
                      kept ? prev.filter((u) => u !== url) : post.images.filter((u) => u === url || prev.includes(u)),
                    )
                  }
                  className="absolute right-1 top-1 rounded-full bg-black/70 px-1.5 text-xs font-bold text-white"
                  aria-label={kept ? "이 사진 삭제" : "삭제 취소"}
                >
                  {kept ? "✕" : "↺"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted">사진 추가 (선택, 여러 장 가능)</label>
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-court file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-court-deep"
        />
      </div>

      {state.error ? (
        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {state.error}
        </p>
      ) : null}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-lime px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-60"
        >
          {compressing ? "이미지 최적화 중..." : pending ? "저장 중..." : "저장"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-muted hover:text-ink"
        >
          취소
        </button>
      </div>
    </form>
  );
}

export function GalleryPostRow({ post }: { post: GalleryAdminRow }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<AdminState>) => {
    setBusy(true);
    const res = await fn();
    setBusy(false);
    if (res?.error) alert(res.error);
    else router.refresh();
  };

  return (
    <li className="rounded-xl border border-line bg-card p-4">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-court-deep">
          {post.images[0] ? (
            <Image src={post.images[0]} alt={post.title} fill sizes="64px" className="object-cover" />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">
            {post.title}
            {!post.published ? (
              <span className="ml-2 rounded-md bg-court-deep/10 px-2 py-0.5 text-xs text-muted">비공개</span>
            ) : null}
          </p>
          <p className="text-xs text-muted">
            이미지 {post.images.length}장 · {new Date(post.created_at).toLocaleDateString("ko-KR")}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          <button
            onClick={() => run(() => setGalleryPublished(post.id, !post.published))}
            disabled={busy}
            className="rounded-lg border border-line px-3 py-1 text-xs font-semibold hover:border-court-bright disabled:opacity-40"
          >
            {post.published ? "비공개로" : "공개로"}
          </button>
          <button
            onClick={() => setEditing((v) => !v)}
            className="rounded-lg border border-line px-3 py-1 text-xs font-semibold hover:border-court-bright"
          >
            {editing ? "닫기" : "수정"}
          </button>
          <button
            onClick={() => {
              if (confirm("이 갤러리 글과 사진을 모두 삭제할까요? 되돌릴 수 없습니다.")) {
                run(() => deleteGalleryPost(post.id));
              }
            }}
            disabled={busy}
            className="rounded-lg border border-danger/40 px-3 py-1 text-xs text-danger hover:bg-danger/10 disabled:opacity-40"
          >
            삭제
          </button>
        </div>
      </div>

      {editing ? (
        <div className="mt-4 border-t border-line pt-4">
          <EditForm post={post} onDone={() => setEditing(false)} />
        </div>
      ) : null}
    </li>
  );
}
