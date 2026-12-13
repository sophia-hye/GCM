"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  setGalleryPublished,
  deleteGalleryPost,
  type AdminState,
} from "@/app/admin/actions";
import { GalleryBlockForm } from "./GalleryBlockForm";
import { postToBlocks, type GalleryBlock } from "@/lib/gallery";

export type GalleryAdminRow = {
  id: string;
  title: string;
  body: string | null;
  images: string[];
  blocks: GalleryBlock[] | null;
  published: boolean;
  created_at: string;
};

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

  const imageCount = post.images?.length ?? 0;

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
            이미지 {imageCount}장 · {new Date(post.created_at).toLocaleDateString("ko-KR")}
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
          <GalleryBlockForm
            mode="edit"
            postId={post.id}
            initialTitle={post.title}
            initialBlocks={postToBlocks(post)}
            onDone={() => setEditing(false)}
          />
        </div>
      ) : null}
    </li>
  );
}
