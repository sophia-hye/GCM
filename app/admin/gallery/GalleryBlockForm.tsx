"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createGalleryPost,
  updateGalleryPost,
  type AdminState,
} from "@/app/admin/actions";
import { compressImage } from "@/lib/compress-image";
import type { GalleryBlock } from "@/lib/gallery";

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-court-bright";

let seq = 0;
const uid = () => `${Date.now()}-${seq++}`;

type ImgItem = { key: string; url?: string; file?: File; preview: string };
type BlockState = { key: string; heading: string; text: string; images: ImgItem[] };

function emptyBlock(): BlockState {
  return { key: uid(), heading: "", text: "", images: [] };
}

function toBlockState(b: GalleryBlock): BlockState {
  return {
    key: uid(),
    heading: b.heading ?? "",
    text: b.text ?? "",
    images: (b.images ?? []).map((url) => ({ key: uid(), url, preview: url })),
  };
}

function hasContent(b: BlockState): boolean {
  return Boolean(b.heading.trim() || b.text.trim() || b.images.length > 0);
}

export function GalleryBlockForm({
  mode,
  postId,
  initialTitle = "",
  initialBlocks,
  onDone,
}: {
  mode: "create" | "edit";
  postId?: string;
  initialTitle?: string;
  initialBlocks?: GalleryBlock[];
  onDone?: () => void;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState<AdminState, FormData>(
    mode === "create" ? createGalleryPost : updateGalleryPost,
    {},
  );
  const [compressing, setCompressing] = useState(false);
  const [title, setTitle] = useState(initialTitle);
  const [blocks, setBlocks] = useState<BlockState[]>(
    initialBlocks && initialBlocks.length > 0
      ? initialBlocks.map(toBlockState)
      : [emptyBlock()],
  );

  useEffect(() => {
    if (!state.ok) return;
    if (mode === "edit") {
      router.refresh();
      onDone?.();
    } else {
      setTitle("");
      setBlocks([emptyBlock()]);
    }
  }, [state.ok, mode, router, onDone]);

  const patchBlock = (key: string, patch: Partial<BlockState>) =>
    setBlocks((prev) => prev.map((b) => (b.key === key ? { ...b, ...patch } : b)));

  const addBlock = () => setBlocks((prev) => [...prev, emptyBlock()]);
  const removeBlock = (key: string) =>
    setBlocks((prev) => (prev.length > 1 ? prev.filter((b) => b.key !== key) : prev));
  const moveBlock = (key: string, dir: -1 | 1) =>
    setBlocks((prev) => {
      const i = prev.findIndex((b) => b.key === key);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const addImages = (key: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const items: ImgItem[] = Array.from(files).map((file) => ({
      key: uid(),
      file,
      preview: URL.createObjectURL(file),
    }));
    setBlocks((prev) =>
      prev.map((b) => (b.key === key ? { ...b, images: [...b.images, ...items] } : b)),
    );
  };
  const removeImage = (blockKey: string, imgKey: string) =>
    setBlocks((prev) =>
      prev.map((b) =>
        b.key === blockKey
          ? { ...b, images: b.images.filter((im) => im.key !== imgKey) }
          : b,
      ),
    );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    const content = blocks.filter(hasContent);
    if (content.length === 0) return;

    setCompressing(true);
    try {
      const fd = new FormData();
      if (mode === "edit" && postId) fd.append("id", postId);
      fd.append("title", title.trim());
      fd.append("blockCount", String(content.length));

      for (let i = 0; i < content.length; i++) {
        const b = content[i];
        fd.append(`block-${i}-heading`, b.heading.trim());
        fd.append(`block-${i}-text`, b.text.trim());
        for (const im of b.images) {
          if (im.url) {
            fd.append(`block-${i}-keep`, im.url);
          } else if (im.file) {
            const c = await compressImage(im.file);
            fd.append(`block-${i}-images`, c, c.name);
          }
        }
      }
      action(fd);
    } finally {
      setCompressing(false);
    }
  }

  const busy = pending || compressing;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted">제목</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="예: 2026 여름 캠프 현장 스케치"
          className={fieldClass}
        />
      </div>

      <div className="space-y-4">
        <p className="text-xs font-semibold text-muted">
          구간 ({blocks.length}) · 소제목 · 글 · 사진을 묶어 위에서 아래로 번갈아 보여줍니다
        </p>

        {blocks.map((b, i) => (
          <div key={b.key} className="rounded-xl border border-line bg-white/60 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-muted">
                구간 {i + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveBlock(b.key, -1)}
                  disabled={i === 0}
                  className="rounded-md border border-line px-2 py-0.5 text-xs disabled:opacity-30"
                  aria-label="위로"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveBlock(b.key, 1)}
                  disabled={i === blocks.length - 1}
                  className="rounded-md border border-line px-2 py-0.5 text-xs disabled:opacity-30"
                  aria-label="아래로"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(b.key)}
                  disabled={blocks.length === 1}
                  className="rounded-md border border-danger/40 px-2 py-0.5 text-xs text-danger disabled:opacity-30"
                >
                  구간 삭제
                </button>
              </div>
            </div>

            <input
              value={b.heading}
              onChange={(e) => patchBlock(b.key, { heading: e.target.value })}
              placeholder="소제목 (선택)"
              className={`${fieldClass} mb-2`}
            />
            <textarea
              value={b.text}
              onChange={(e) => patchBlock(b.key, { text: e.target.value })}
              rows={4}
              placeholder="이 구간의 글 (선택) · 줄바꿈은 그대로 반영됩니다"
              className={fieldClass}
            />

            {b.images.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {b.images.map((im) => (
                  <div
                    key={im.key}
                    className="relative h-20 w-20 overflow-hidden rounded-lg bg-court-deep"
                  >
                    <Image src={im.preview} alt="" fill sizes="80px" className="object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(b.key, im.key)}
                      className="absolute right-1 top-1 rounded-full bg-black/70 px-1.5 text-xs font-bold text-white"
                      aria-label="이 사진 빼기"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            <label className="mt-3 block">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                사진 추가 (여러 장 가능)
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  addImages(b.key, e.target.files);
                  e.target.value = "";
                }}
                className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-court file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-court-deep"
              />
            </label>
          </div>
        ))}

        <button
          type="button"
          onClick={addBlock}
          className="w-full rounded-xl border border-dashed border-line py-2.5 text-sm font-semibold text-muted hover:border-court-bright hover:text-ink"
        >
          + 구간 추가
        </button>
      </div>

      {state.error ? (
        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {state.error}
        </p>
      ) : null}
      {state.ok && mode === "create" ? (
        <p className="rounded-lg border border-lime/40 bg-lime/10 px-3 py-2 text-sm text-lime">
          갤러리에 등록되었습니다.
        </p>
      ) : null}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-full bg-lime px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-60"
        >
          {compressing
            ? "이미지 최적화 중..."
            : pending
              ? "저장 중..."
              : mode === "create"
                ? "갤러리에 등록"
                : "저장"}
        </button>
        {mode === "edit" ? (
          <button
            type="button"
            onClick={onDone}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-muted hover:text-ink"
          >
            취소
          </button>
        ) : null}
      </div>
    </form>
  );
}
